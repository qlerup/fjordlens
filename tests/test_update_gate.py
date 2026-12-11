import sqlite3
import tempfile
import threading
import unittest
from pathlib import Path

from media_activity import MediaActivity
from update_gate import UpdateBusy, UploadGate, maintenance


class UpdateAdmissionTests(unittest.TestCase):
    def test_batch_and_processing_handoff_across_workers(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            uploader = UploadGate(root)
            processor = UploadGate(root)
            activity = MediaActivity(lambda: sqlite3.connect(root / 'jobs.db'), lambda pid: '', processor)
            waiting, updating, finish = (threading.Event() for _ in range(3))

            def update():
                with maintenance(root, waiting.set):
                    updating.set()
                    finish.wait(5)

            uploader.enter()
            uploader.transfer('client:1', True, 60, new=True)
            uploader.leave()
            thread = threading.Thread(target=update)
            thread.start()
            try:
                self.assertTrue(waiting.wait(3))
                uploader.enter()
                try:
                    with self.assertRaises(UpdateBusy):
                        uploader.transfer('client:2', True, 60, new=True)
                    uploader.check_batch('client:1')
                    activity.queue('uploads/photo.jpg')
                    uploader.transfer('client:1', False, 60)
                finally:
                    uploader.leave()
                with activity.processing(['uploads/photo.jpg'], consume_queue=True):
                    self.assertFalse(updating.wait(1.1))
                self.assertTrue(updating.wait(3))
                with self.assertRaises(UpdateBusy):
                    uploader.enter()
                with self.assertRaises(UpdateBusy), maintenance(root, self.fail):
                    self.fail('Duplicate update entered')
            finally:
                finish.set()
                thread.join(5)
            uploader.enter()
            uploader.leave()

    def test_expired_transfer_and_failed_update_release_admission(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            gate = UploadGate(root)
            gate.enter()
            gate.transfer('abandoned', True, -1)
            gate.leave()
            with self.assertRaises(ValueError), maintenance(root, self.fail):
                raise ValueError()
            self.assertFalse(list(root.glob('transfer-*')))
            gate.check_new()
