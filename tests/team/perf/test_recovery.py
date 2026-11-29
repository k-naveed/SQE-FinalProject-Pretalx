"""Verify Pretalx becomes available again after a clean server restart."""

from __future__ import annotations

import os
import shutil
import subprocess
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]


def _is_ready(url: str) -> bool:
    try:
        with urllib.request.urlopen(url, timeout=2) as response:  # noqa: S310 -- CI URL is supplied by the controlled test environment.
            return response.status == 200
    except (OSError, urllib.error.URLError):
        return False


def _wait_until_ready(
    process: subprocess.Popen[str], url: str, timeout: int = 60
) -> None:
    deadline = time.monotonic() + timeout
    while time.monotonic() < deadline:
        if process.poll() is not None:
            raise AssertionError(
                f"Recovery server exited early with code {process.returncode}."
            )
        if _is_ready(url):
            return
        time.sleep(1)
    raise AssertionError(
        f"Recovery server did not become ready at {url} within {timeout}s."
    )


def _start_server(port: int, log_file: Path) -> subprocess.Popen[str]:
    env = os.environ.copy()
    env["PORT"] = str(port)
    log_handle = log_file.open("w", encoding="utf-8")
    bash = shutil.which("bash")
    if bash is None:
        raise RuntimeError("bash is required to run the recovery test.")
    process = subprocess.Popen(  # noqa: S603 -- fixed repository script; bash is resolved from the trusted runner PATH.
        [bash, "scripts/start.sh"],
        cwd=ROOT,
        env=env,
        stdout=log_handle,
        stderr=subprocess.STDOUT,
        text=True,
        start_new_session=True,
    )
    log_handle.close()
    return process


def _stop_server(process: subprocess.Popen[str]) -> None:
    if process.poll() is None:
        process.terminate()
        try:
            process.wait(timeout=15)
        except subprocess.TimeoutExpired:
            process.kill()
            process.wait(timeout=10)


def test_pretalx_recovers_after_server_restart(tmp_path: Path) -> None:
    """Start the app, stop it, restart it on the same port, and verify readiness."""
    port = int(os.environ.get("RECOVERY_PORT", "8010"))
    url = os.environ.get("RECOVERY_URL", f"http://127.0.0.1:{port}/sqe-conf/")
    first_log = tmp_path / "recovery-first-start.log"
    second_log = tmp_path / "recovery-second-start.log"

    first = _start_server(port, first_log)
    try:
        _wait_until_ready(first, url)
    finally:
        _stop_server(first)

    second = _start_server(port, second_log)
    try:
        _wait_until_ready(second, url)
        if not _is_ready(url):
            raise AssertionError("Pretalx did not remain available after restart.")
    finally:
        _stop_server(second)
