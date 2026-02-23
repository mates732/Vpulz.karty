#!/usr/bin/env python3
"""
High-resolution Matplotlib renderer for Vpulz share card (Monochrome Swiss-Precision)

Usage:
  python vpulz_card_renderer.py            # uses built-in sample Pull Session (8500 kg)
  python vpulz_card_renderer.py --session last_session.json

Output: vpulz_share_card.png (300 DPI)
"""
import json
import argparse
from pathlib import Path
from typing import List, Dict

import matplotlib.pyplot as plt
import numpy as np

SCRIPTS_DIR = Path(__file__).resolve().parent
OUT_FILE = SCRIPTS_DIR / "vpulz_share_card.png"

# Palette
BLACK = "#000000"
WHITE = "#FFFFFF"
GHOST = "#1A1A1A"


def render_card(session_name: str, workout: List[Dict], user_stats: Dict, out_path: Path = OUT_FILE):
    total_volume = sum(int(e["sets"]) * int(e["reps"]) * int(e["weight"]) for e in workout)

    plt.style.use("dark_background")
    # High density: 6in x 10in at 300 DPI -> 1800x3000 px
    fig, ax = plt.subplots(figsize=(6, 10), dpi=300, facecolor=BLACK)
    ax.set_facecolor(BLACK)
    ax.axis("off")

    # Header (spaced) — small label
    header = " ".join(list("VPULZ — PERFORMANCE"))
    ax.text(0.5, 0.94, header, color=WHITE, fontsize=12, ha="center", weight="light")

    # Session title
    ax.text(0.5, 0.905, session_name.upper(), color=WHITE, fontsize=20, ha="center", weight="bold")

    # HERO: Massive Total Volume centered
    hero_text = f"{total_volume:,} KG"
    ax.text(0.5, 0.75, hero_text, color=WHITE, fontsize=80, ha="center", weight="heavy", family="sans-serif")
    label_text = " ".join(list("TOTAL VOLUME"))
    ax.text(0.5, 0.695, label_text, color=GHOST, fontsize=10, ha="center", weight="bold")

    # Visualizer: Vertical bar chart for intensity per exercise
    exercises = [e["name"] for e in workout]
    load_values = [int(e["sets"]) * int(e["reps"]) * int(e["weight"]) for e in workout]
    intensities = [min(10.0, (e["weight"] / user_stats.get("weight_kg", 120)) * 10) for e in workout]

    # Normalize for bar heights within allocated region
    max_capacity = max(load_values) if load_values else 1
    n = len(exercises)
    left = 0.1
    right = 0.9
    width = (right - left) / (n * 1.4)
    x_positions = np.linspace(left + width / 2, right - width / 2, n)

    # For each exercise draw a background capacity bar (stippled) and an actual load bar (solid)
    bar_bottom = 0.36
    bar_top = 0.62
    bar_height_area = bar_top - bar_bottom

    for xi, name, lv in zip(x_positions, exercises, load_values):
        capacity_h = bar_height_area  # full capacity box
        # background: stippled/dotted rectangle
        rect_bg = plt.Rectangle((xi - width / 2, bar_bottom), width, capacity_h,
                                facecolor="none", edgecolor=GHOST, hatch='.', linewidth=0.6)
        ax.add_patch(rect_bg)
        # active: height proportional to load / max_capacity
        active_h = (lv / max_capacity) * capacity_h if max_capacity else 0
        rect_act = plt.Rectangle((xi - width / 2, bar_bottom), width, active_h,
                                 facecolor=WHITE, edgecolor=WHITE, linewidth=0)
        ax.add_patch(rect_act)
        # label below
        ax.text(xi, bar_bottom - 0.03, name.upper(), color=WHITE, fontsize=8, ha='center')

    # Footer box with metadata
    footer_text = f"STATUS: {user_stats.get('phase','PPL').upper()} | {user_stats.get('height_cm')}CM | {user_stats.get('weight_kg')}KG"
    # draw 1px border box: translate to figure coords
    footer_box_y = 0.06
    footer_box_h = 0.06
    # draw border rectangle
    rect_footer = plt.Rectangle((0.05, footer_box_y), 0.9, footer_box_h, facecolor='none', edgecolor=GHOST, linewidth=0.5)
    ax.add_patch(rect_footer)
    ax.text(0.5, footer_box_y + footer_box_h / 2, footer_text, color=GHOST, fontsize=8, ha='center', va='center', family='monospace')

    # Save output
    fig.savefig(out_path, dpi=300, bbox_inches='tight', facecolor=BLACK)
    plt.close(fig)
    print(f"Rendered: {out_path} — total volume {total_volume}kg")


def load_session(path: Path):
    data = json.loads(path.read_text())
    return data.get('workout', []), data.get('user', {})


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--session', type=str, help='JSON session file in scripts folder')
    args = parser.parse_args()

    if args.session:
        session_path = SCRIPTS_DIR / args.session
        if not session_path.exists():
            print(f"Session file not found: {session_path}")
            raise SystemExit(1)
        workout, user = load_session(session_path)
        render_card('Pull Session', workout, user)
    else:
        # Built-in sample (matches 8500 kg)
        sample = [
            {"name": "Deadlift", "sets": 3, "reps": 5, "weight": 160},
            {"name": "Bent-Over Row", "sets": 4, "reps": 8, "weight": 80},
            {"name": "Weighted Pull-Up", "sets": 4, "reps": 6, "weight": 35},
            {"name": "Lat Pulldown", "sets": 3, "reps": 10, "weight": 63},
            {"name": "Face Pull", "sets": 3, "reps": 15, "weight": 18},
        ]
        user = {"height_cm": 198, "weight_kg": 120, "phase": "PPL"}
        render_card('Pull Session', sample, user)
