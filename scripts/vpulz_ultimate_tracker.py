import matplotlib.pyplot as plt
import numpy as np
import json
import shutil
from pathlib import Path
import subprocess
import socket
import sys
import time

ATHLETE = {"height": 198, "weight": 120, "phase": "MAINTENANCE"}
PALETTE = {"black": "#000000", "white": "#FFFFFF"}
DPI = 300


def calc_volume(row):
    # row["sets"] is a list of set dicts: {reps, weight}
    return sum(int(s["reps"]) * int(s["weight"]) for s in row["sets"])


def input_workout():
    print("VPULZ-GEN-7 — INTERACTIVE TRACKER")
    print("Enter exercises; leave name empty to finish.\n")
    rows = []
    while True:
        name = input("Exercise (leave empty to finish): ").strip()
        if not name:
            break
        print(" Enter sets for this exercise. Type 'n' or 'next' to finish this exercise.")
        sets_list = []
        set_idx = 1
        while True:
            reps_raw = input(f"  Set {set_idx} reps (or 'n' to next): ").strip()
            if reps_raw.lower() in ("n", "next"):
                break
            if reps_raw == "":
                print("  Empty input — type reps number or 'n' to finish this exercise.")
                continue
            try:
                reps = int(reps_raw)
            except ValueError:
                print("  Invalid reps — enter a number or 'n' to finish.")
                continue
            weight_raw = input(f"  Set {set_idx} weight (kg): ").strip()
            try:
                weight = int(weight_raw)
            except ValueError:
                print("  Invalid weight — enter a number (kg). Try this set again.")
                continue
            sets_list.append({"reps": reps, "weight": weight})
            set_idx += 1
        if sets_list:
            rows.append({"name": name, "sets": sets_list})
        else:
            print(f" No sets recorded for '{name}', skipping exercise.")
    return rows


def render_card(workout, athlete):
    total_volume = sum(calc_volume(r) for r in workout)
    exercises = [r["name"] for r in workout]
    vols = [calc_volume(r) for r in workout]

    fig, ax = plt.subplots(figsize=(6, 10), dpi=DPI, facecolor=PALETTE["black"])
    ax.set_facecolor(PALETTE["black"])
    ax.axis("off")

    cols = np.linspace(0.06, 0.94, 13)  # 12-column grid edges

    ax.text(0.5, 0.96, "VPULZ PERFORMANCE LAB", color=PALETTE["white"],
            fontsize=13, ha="center", weight="bold", family="sans-serif")
    ax.text(0.5, 0.81, f"{total_volume:,} KG", color=PALETTE["white"],
            fontsize=82, ha="center", weight="bold", family="sans-serif")
    ax.text(0.5, 0.75, "TOTAL VOLUME", color=PALETTE["white"],
            fontsize=12, ha="center", family="monospace")

    n = len(exercises)
    if n:
        bar_left, bar_right = cols[1], cols[-2]
        bar_w = (bar_right - bar_left) / max(n, 1) * 0.65
        max_vol = max(vols) if vols else 1
        x_positions = np.linspace(bar_left, bar_right, n)
        for x, name, vol, row in zip(x_positions, exercises, vols, workout):
            ax.add_patch(plt.Rectangle((x - bar_w / 2, 0.40), bar_w, 0.22,
                                       fill=False, edgecolor=PALETTE["white"],
                                       hatch="...", linewidth=1))
            h = 0.22 * (vol / max_vol) if max_vol else 0
            ax.add_patch(plt.Rectangle((x - bar_w / 2, 0.40), bar_w, h,
                                       facecolor=PALETTE["white"], edgecolor=PALETTE["white"], linewidth=0))
            # show exercise name and per-set breakdown
            sets_summary = ", ".join(f"{s['reps']}@{s['weight']}" for s in row["sets"]) if row.get("sets") else ""
            ax.text(x, 0.395, name.upper(), color=PALETTE["white"], fontsize=9, ha="center", family="monospace")
            ax.text(x, 0.365, sets_summary, color=PALETTE["white"], fontsize=8, ha="center", family="monospace")

    footer_y, footer_h = 0.07, 0.06
    ax.add_patch(plt.Rectangle((cols[1], footer_y), cols[-2] - cols[1], footer_h,
                               fill=False, edgecolor=PALETTE["white"], linewidth=0.6))
    meta = f"STATUS: {athlete['phase']} | {athlete['height']}CM | {athlete['weight']}KG"
    ax.text(0.5, footer_y + footer_h / 2, meta, color=PALETTE["white"],
            fontsize=10, ha="center", va="center", family="monospace")

    plt.savefig("vpulz_gen7_card.png", dpi=DPI, bbox_inches="tight", facecolor=PALETTE["black"])
    plt.close(fig)
    print("Card saved: vpulz_gen7_card.png")


def export_session(workout, athlete, out_dir: Path):
    session = {"user": athlete, "workout": workout}
    out_dir.mkdir(parents=True, exist_ok=True)
    json_path = out_dir / "last_session.json"
    json_path.write_text(json.dumps(session, indent=2))
    print(f"Session JSON saved: {json_path}")
    return json_path


if __name__ == "__main__":
    data = input_workout()
    render_card(data, ATHLETE)
    # export JSON and copy PNG+JSON into expo assets for the Expo app to pick up
    SCRIPTS_DIR = Path(__file__).resolve().parent
    expo_assets = SCRIPTS_DIR.parent / "expo-demo" / "assets"
    # write session JSON in scripts and copy to expo assets
    local_json = SCRIPTS_DIR / "last_session.json"
    session = {"user": ATHLETE, "workout": data}
    local_json.write_text(json.dumps(session, indent=2))
    try:
        expo_assets.mkdir(parents=True, exist_ok=True)
        shutil.copy2(str(local_json), str(expo_assets / "last_session.json"))
        shutil.copy2(str(SCRIPTS_DIR / "vpulz_gen7_card.png"), str(expo_assets / "vpulz_share_card.png"))
        print(f"Copied PNG and JSON to {expo_assets}")
    except Exception as e:
        print(f"Warning: could not copy assets into expo folder: {e}")
    # ensure a simple HTTP server is running in scripts/ to serve JSON for Expo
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

    http_port = 8000
    if not is_port_in_use(http_port):
        try:
            # start server detached
            subprocess.Popen([sys.executable, '-m', 'http.server', str(http_port)], cwd=str(SCRIPTS_DIR), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, stdin=subprocess.DEVNULL)
            # give it a moment to start
            time.sleep(0.5)
        except Exception as e:
            print(f"Could not start HTTP server: {e}")
    else:
        print(f"HTTP server already running on port {http_port}")

    local_ip = get_local_ip()
    print(f"Session available at http://{local_ip}:{http_port}/last_session.json")
    print(f"PNG available at http://{local_ip}:{http_port}/vpulz_gen7_card.png")