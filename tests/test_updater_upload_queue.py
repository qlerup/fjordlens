import tempfile
import threading
import unittest
from pathlib import Path
from unittest.mock import patch

from update_gate import UploadGate, UpdateBusy
from updater_service import app as updater


class UpdaterQueueTest(unittest.TestCase):
    def test_self_update_waits_and_reopens_uploads_after_script_failure(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            gate = UploadGate(root / '.fjordlens-update')
            waiting = threading.Event()
            script = root / 'update.sh'
            script.write_text('exit 1\n')

            def status(state):
                if state.get('phase') == 'queued':
                    waiting.set()

            with (patch.object(updater, 'APP_DIR', root),
                  patch.object(updater, 'UPDATE_SCRIPT', script),
                  patch.object(updater, 'reset_log'), patch.object(updater, 'append_log'),
                  patch.object(updater, 'git_info', return_value={}),
                  patch.object(updater, 'update_state', side_effect=status) as updates):
                gate.enter()
                thread = threading.Thread(target=updater.run_update_job, args=('test', False, 'main'))
                thread.start()
                try:
                    self.assertTrue(waiting.wait(3))
                    with self.assertRaises(UpdateBusy):
                        gate.check_new()
                finally:
                    gate.leave()
                    thread.join(5)
                self.assertFalse(thread.is_alive())
                self.assertEqual(updates.call_args.args[0]['status'], 'failed')
                gate.check_new()
