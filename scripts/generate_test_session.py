#!/usr/bin/env python3
"""Generate a test session, render card, export JSON and copy to Expo assets.
Shows a simple loading indicator while rendering.
"""
import time
import json
import shutil
import socket
import subprocess
import sys
from pathlib import Path

from vpulz_ultimate_tracker import render_card, ATHLETE


def make_test_session():
    # Per-set varying reps and weights
    return [
        {"name": "Deadlift", "sets": [{"reps": 5, "weight": 160}, {"reps": 3, "weight": 180}, {"reps": 2, "weight": 200}]},
        {"name": "Bent-Over Row", "sets": [{"reps": 8, "weight": 80}, {"reps": 6, "weight": 85}, {"reps": 6, "weight": 87}]},
        {"name": "Weighted Pull-Up", "sets": [{"reps": 6, "weight": 35}, {"reps": 5, "weight": 37}, {"reps": 4, "weight": 40}]},
        {"name": "Lat Pulldown", "sets": [{"reps": 10, "weight": 63}, {"reps": 10, "weight": 63}, {"reps": 8, "weight": 68}]},
        {"name": "Face Pull", "sets": [{"reps": 15, "weight": 18}, {"reps": 15, "weight": 18}, {"reps": 12, "weight": 20}]},
    ]


def write_session_json(session, out_path: Path):
    out_path.write_text(json.dumps({"user": ATHLETE, "workout": session}, indent=2))
    print(f"Wrote session JSON to {out_path}")


def copy_to_expo_assets(scripts_dir: Path):
    expo_assets = scripts_dir.parent / "expo-demo" / "assets"
    expo_assets.mkdir(parents=True, exist_ok=True)
    shutil.copy2(scripts_dir / "last_session.json", expo_assets / "last_session.json")
    if (scripts_dir / "vpulz_gen7_card.png").exists():
        shutil.copy2(scripts_dir / "vpulz_gen7_card.png", expo_assets / "vpulz_share_card.png")
    print(f"Copied assets to {expo_assets}")


def is_port_in_use(port: int, host: str = '127.0.0.1') -> bool:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.settimeout(0.5)
        try:
            s.connect((host, port))
            return True
        except Exception:
            return False


def get_local_ip():
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except Exception:
        return '127.0.0.1'


def ensure_http_server(scripts_dir: Path, port: int = 8000):
    if not is_port_in_use(port):
        subprocess.Popen([sys.executable, '-m', 'http.server', str(port)], cwd=str(scripts_dir), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, stdin=subprocess.DEVNULL)
        time.sleep(0.5)
        print(f"Started HTTP server on port {port}")
    else:
        print(f"HTTP server already running on port {port}")


def loading_spinner(seconds: float):
    t0 = time.time()
    spinner = ['|', '/', '-', '\\']
    idx = 0
    while time.time() - t0 < seconds:
        print(f"Rendering... {spinner[idx % len(spinner)]}", end='\r')
        time.sleep(0.15)
        idx += 1
    print(' ' * 30, end='\r')


if __name__ == '__main__':
    SCRIPTS_DIR = Path(__file__).resolve().parent
    session = make_test_session()
    # render with a short loading indicator
    loading_spinner(1.2)
    render_card(session, ATHLETE)
    # write JSON locally
    local_json = SCRIPTS_DIR / 'last_session.json'
    write_session_json(session, local_json)
    # copy into expo assets
    copy_to_expo_assets(SCRIPTS_DIR)
    # ensure HTTP server running and print URLs
    ensure_http_server(SCRIPTS_DIR, port=8000)
    ip = get_local_ip()
    print(f"Session URL: http://{ip}:8000/last_session.json")
    print(f"PNG URL: http://{ip}:8000/vpulz_gen7_card.png")
