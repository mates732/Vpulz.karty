#!/usr/bin/env python3
"""
Interactive Workout Tracker (terminal)

Features:
- Interactive input loop for exercises (Exercise, Sets, Reps, Weight)
- Validation of numeric inputs
- Calculates Total Volume and a Relative Intensity metric
- Option to load a predefined "Pull Session" that totals 8500 kg
- Option to export session to JSON for the renderer
"""
import json
from pathlib import Path
from typing import List, Dict

DEFAULT_USER = {"height_cm": 198, "weight_kg": 120, "phase": "PPL"}
SCRIPTS_DIR = Path(__file__).resolve().parent


def calc_volume(entry: Dict) -> int:
    return int(entry["sets"]) * int(entry["reps"]) * int(entry["weight"])


def relative_intensity(entry: Dict, user_weight_kg: float) -> float:
    # Simple, transparent metric: weight as a multiple of bodyweight scaled to 0-10
    ratio = float(entry["weight"]) / float(user_weight_kg)
    intensity = ratio * 10  # e.g. bodyweight = 1 -> 10
    return round(min(intensity, 10.0), 2)


def session_metrics(workout: List[Dict], user_stats: Dict):
    total_volume = sum(calc_volume(e) for e in workout)
    # volume-weighted intensity (0-10)
    if total_volume == 0:
        avg_rel_intensity = 0.0
    else:
        weighted = sum(calc_volume(e) * relative_intensity(e, user_stats["weight_kg"]) for e in workout)
        avg_rel_intensity = round(weighted / total_volume, 2)
    return total_volume, avg_rel_intensity


SAMPLE_PULL_SESSION = [
    {"name": "Deadlift", "sets": 3, "reps": 5, "weight": 160},
    {"name": "Bent-Over Row", "sets": 4, "reps": 8, "weight": 80},
    {"name": "Weighted Pull-Up", "sets": 4, "reps": 6, "weight": 35},
    {"name": "Lat Pulldown", "sets": 3, "reps": 10, "weight": 63},
    {"name": "Face Pull", "sets": 3, "reps": 15, "weight": 18},
]


def print_session(workout: List[Dict], user_stats: Dict):
    print("\n--- Session ---")
    for i, e in enumerate(workout, 1):
        vol = calc_volume(e)
        ri = relative_intensity(e, user_stats["weight_kg"])
        print(f"{i}. {e['name']:20} {e['sets']:>2}x{e['reps']:<2} @{e['weight']:>3}kg  vol={vol:5}  rel={ri:4}")
    total, avg = session_metrics(workout, user_stats)
    print(f"\nTotal Volume: {total:,} KG")
    print(f"Volume-weighted Relative Intensity: {avg} / 10")


def input_number(prompt: str, integer: bool = True, minval: int = 0):
    while True:
        try:
            raw = input(prompt).strip()
            if raw == "":
                return 0 if integer else 0.0
            val = int(raw) if integer else float(raw)
            if val < minval:
                print(f"Value must be >= {minval}")
                continue
            return val
        except ValueError:
            print("Invalid number — try again.")


def interactive_loop():
    print("Vpulz — Interactive Tracker (Terminal)")
    user = DEFAULT_USER.copy()
    workout: List[Dict] = []

    while True:
        cmd = input("\nCommand [add/list/sample/export/render/clear/quit]: ").strip().lower()
        if cmd in ("q", "quit", "exit"):
            break
        if cmd in ("add", "a"):
            name = input("Exercise name: ").strip() or "Unnamed"
            sets = input_number("Sets: ")
            reps = input_number("Reps: ")
            weight = input_number("Weight (kg): ")
            workout.append({"name": name, "sets": sets, "reps": reps, "weight": weight})
            print(f"Added {name} — {sets}x{reps} @{weight}kg")
            print_session(workout, user)
            continue
        if cmd in ("list", "ls"):
            print_session(workout, user)
            continue
        if cmd == "sample":
            workout = [e.copy() for e in SAMPLE_PULL_SESSION]
            print("Loaded sample Pull Session (target 8,500 kg)")
            print_session(workout, user)
            continue
        if cmd == "clear":
            workout = []
            print("Cleared session")
            continue
        if cmd == "export":
            out = {
                "user": user,
                "workout": workout,
            }
            p = SCRIPTS_DIR / "last_session.json"
            p.write_text(json.dumps(out, indent=2))
            print(f"Exported session to {p}")
            continue
        if cmd == "render":
            # Export and suggest running the renderer
            p = SCRIPTS_DIR / "last_session.json"
            p.write_text(json.dumps({"user": user, "workout": workout}, indent=2))
            print(f"Session saved to {p}. Run `python vpulz_card_renderer.py --session {p.name}` to render PNG.")
            continue
        print("Unknown command — try add/list/sample/export/render/clear/quit")


if __name__ == "__main__":
    interactive_loop()
