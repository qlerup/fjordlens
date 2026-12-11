"""Cross-container admission on a shared bind mount. Kernel locks die with their owner."""
import fcntl
import hashlib
import os
import threading
import time
from contextlib import contextmanager
from pathlib import Path


class UpdateBusy(Exception):
    pass


def lock(root, name, mode):
    root.mkdir(parents=True, exist_ok=True)
    stream = (root / name).open("a+b")
    try:
        fcntl.flock(stream, mode | fcntl.LOCK_NB)
    except BlockingIOError:
        stream.close()
        return None
    return stream


def live_transfers(root, cleanup=False):
    for lease in root.glob("transfer-*"):
        try:
            if lease.stat().st_mtime > time.time():
                return True
            if cleanup:
                lease.unlink()
        except FileNotFoundError:
            continue
    return False


@contextmanager
def maintenance(root, waiting):
    owner = lock(root, "updater", fcntl.LOCK_EX)
    if owner is None:
        raise UpdateBusy("En anden FjordLens-opdatering er allerede i kø eller i gang.")
    with owner, (root / "intent").open("a+b") as intent:
        fcntl.flock(intent, fcntl.LOCK_EX)
        announced = False
        while True:
            # Let admitted batches acquire work between chunks while their
            # heartbeat is live. Recheck under the exclusive lock at handoff.
            if not live_transfers(root):
                work = lock(root, "work", fcntl.LOCK_EX)
                if work is not None:
                    with work:
                        if not live_transfers(root, cleanup=True):
                            yield
                            return
            if not announced:
                waiting()
                announced = True
            time.sleep(1)


class UploadGate:
    def __init__(self, root):
        self.root = Path(root)
        self.mutex = threading.Lock()
        self.users = 0
        self.work = None

    def enter(self):
        with self.mutex:
            if not self.users:
                self.work = lock(self.root, "work", fcntl.LOCK_SH)
                if self.work is None:
                    raise UpdateBusy()
            self.users += 1

    def leave(self):
        with self.mutex:
            self.users -= 1
            if not self.users:
                self.work.close()
                self.work = None

    @contextmanager
    def background(self):
        self.root.mkdir(parents=True, exist_ok=True)
        with (self.root / "work").open("a+b") as stream:
            fcntl.flock(stream, fcntl.LOCK_SH)
            yield

    def check_new(self):
        intent = lock(self.root, "intent", fcntl.LOCK_SH)
        if intent is None:
            raise UpdateBusy()
        intent.close()

    def lease_path(self, key):
        return self.root / ("transfer-" + hashlib.sha256(key.encode()).hexdigest())

    def check_batch(self, key):
        try:
            if self.lease_path(key).stat().st_mtime > time.time():
                return
        except FileNotFoundError:
            pass
        self.check_new()

    def transfer(self, key, active, ttl, new=False, admitted=False):
        lease = self.lease_path(key)
        if active:
            if new:
                self.check_new()
            elif not admitted:
                self.check_batch(key)
            lease.touch()
            expires = time.time() + ttl
            os.utime(lease, (expires, expires))
        else:
            lease.unlink(missing_ok=True)
