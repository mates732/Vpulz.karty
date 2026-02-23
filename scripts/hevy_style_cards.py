#!/usr/bin/env python3
"""
Generate six share-card PNGs in a Hevy-inspired style from a workout session.
Input: last_session.json (structure: { user: {height_cm, weight_kg, phase}, workout: [ {name, sets:[{reps, weight}], muscle?: str} ] })
Output: six PNGs in scripts/output_cards/
"""
import json
from pathlib import Path
import shutil
import matplotlib.pyplot as plt
import numpy as np

DARK_BG = '#071025'
TEXT = '#ffffff'
SUB = '#9fb4da'
ACCENT = '#4ad0ff'

SCRIPTS_DIR = Path(__file__).resolve().parent
OUTPUT_DIR = SCRIPTS_DIR / 'output_cards'
SESSION_JSON = SCRIPTS_DIR / 'last_session.json'
EXPO_ASSETS = SCRIPTS_DIR.parent / 'expo-demo' / 'assets'


def load_session(path=SESSION_JSON):
    data = json.loads(path.read_text())
    return data.get('user', {}), data.get('workout', []), data


def calc_metrics(workout, session_meta=None):
    session_meta = session_meta or {}
    exercise_stats = []
    total_volume = 0
    total_sets = 0
    total_reps = 0
    for ex in workout:
        ex_sets = ex.get('sets', []) or []
        sets_cnt = len(ex_sets)
        ex_reps = sum((s.get('reps', 0) or 0) for s in ex_sets)
        ex_vol = sum(((s.get('reps', 0) or 0) * (s.get('weight', 0) or 0)) for s in ex_sets)
        exercise_stats.append({
            'name': ex.get('name', 'Exercise'),
            'muscle': (ex.get('muscle') or '').title() or 'Other',
            'sets': sets_cnt,
            'reps': ex_reps,
            'volume': ex_vol,
        })
        total_volume += ex_vol
        total_sets += sets_cnt
        total_reps += ex_reps

    duration_min = (
        session_meta.get('duration_min')
        or int((session_meta.get('duration_seconds') or 0) // 60) or None
    )
    if duration_min is None:
        duration_min = 69  # fallback placeholder

    return {
        'sets': total_sets,
        'volume': total_volume,
        'exercises': len(workout),
        'duration_min': duration_min,
        'total_reps': total_reps,
        'exercise_stats': exercise_stats,
    }


def base_fig():
    fig, ax = plt.subplots(figsize=(6, 12), dpi=220)
    fig.patch.set_facecolor(DARK_BG)
    ax.set_facecolor(DARK_BG)
    ax.axis('off')
    return fig, ax


def save(fig, name):
    OUTPUT_DIR.mkdir(exist_ok=True)
    fig.savefig(OUTPUT_DIR / name, bbox_inches='tight', facecolor=DARK_BG)
    plt.close(fig)


def fmt_kg(v):
    return f"{int(round(v)):,} kg"


def fmt_duration(mins):
    return f"{mins//60}h {mins%60}min"


def card_hero(metrics, session_meta):
    title = session_meta.get('workout_name') or 'Great work!'
    fig, ax = base_fig()
    ax.text(0.5, 0.9, title, ha='center', va='center', color=TEXT, fontsize=18, weight='bold')
    ax.text(0.5, 0.86, "This is your workout", ha='center', color=SUB, fontsize=11)
    ax.text(0.5, 0.62, fmt_kg(metrics['volume']), ha='center', color=TEXT, fontsize=46, weight='bold')
    ax.text(0.5, 0.56, "Total volume", ha='center', color=SUB, fontsize=14)
    ax.text(0.5, 0.46, f"{metrics['sets']} sets · {metrics['total_reps']} reps", ha='center', color=SUB, fontsize=12)
    ax.text(0.5, 0.3, "Proud of your consistency!", ha='center', color=SUB, fontsize=13)
    save(fig, 'card1_hero.png')


def card_stats(metrics):
    fig, ax = base_fig()
    ax.text(0.5, 0.9, "Workout stats", ha='center', color=TEXT, fontsize=18, weight='bold')
    rows = [
        ("Duration", fmt_duration(metrics['duration_min'])),
        ("Volume", fmt_kg(metrics['volume'])),
        ("Sets", f"{metrics['sets']}"),
        ("Exercises", f"{metrics['exercises']}"),
        ("Total reps", f"{metrics['total_reps']}")
    ]
    y = 0.75
    for label, val in rows:
        ax.text(0.08, y, label, color=SUB, fontsize=13, ha='left')
        ax.text(0.92, y, val, color=TEXT, fontsize=17, ha='right', weight='bold')
        y -= 0.09
    save(fig, 'card2_stats.png')


def card_radar(workout, metrics):
    muscles = ['Back', 'Chest', 'Legs', 'Arms', 'Core', 'Shoulders', 'Other']
    weights = {m: 0 for m in muscles}
    for ex in workout:
        muscle = (ex.get('muscle') or '').title() or 'Other'
        muscle = muscle if muscle in weights else 'Other'
        for s in ex.get('sets', []):
            weights[muscle] += (s.get('reps', 0) or 0) * (s.get('weight', 0) or 0)
    vals = [weights[m] for m in muscles]
    vals = vals if any(vals) else [1]*len(muscles)
    angles = np.linspace(0, 2*np.pi, len(muscles), endpoint=False).tolist()
    vals_c = vals + [vals[0]]
    angles_c = angles + [angles[0]]
    fig, ax = plt.subplots(figsize=(6, 6), dpi=220, subplot_kw=dict(polar=True))
    fig.patch.set_facecolor(DARK_BG)
    ax.set_facecolor(DARK_BG)
    ax.plot(angles_c, vals_c, color=ACCENT, linewidth=2)
    ax.fill(angles_c, vals_c, color=ACCENT, alpha=0.3)
    ax.set_xticks(angles)
    ax.set_xticklabels(muscles, color=SUB, fontsize=9)
    ax.set_yticklabels([])
    ax.spines['polar'].set_color(SUB)
    ax.grid(color='#1a2a44')
    ax.set_title("Muscle volume split", color=TEXT, fontsize=13, pad=14)
    save(fig, 'card3_radar.png')


def card_list(workout, metrics):
    fig, ax = base_fig()
    ax.text(0.08, 0.92, "Session breakdown", color=TEXT, fontsize=18, weight='bold', ha='left')
    ax.text(0.08, 0.86, f"{fmt_duration(metrics['duration_min'])}", color=SUB, fontsize=12, ha='left')
    ax.text(0.40, 0.86, fmt_kg(metrics['volume']), color=SUB, fontsize=12, ha='left')
    y = 0.78
    for idx, ex in enumerate(metrics['exercise_stats'][:8]):
        ax.text(0.08, y, ex['name'], color=TEXT, fontsize=12, ha='left', weight='bold')
        ax.text(0.08, y-0.035, f"{ex['sets']} sets · {ex['reps']} reps", color=SUB, fontsize=10, ha='left')
        ax.text(0.92, y-0.01, fmt_kg(ex['volume']), color=ACCENT, fontsize=12, ha='right', weight='bold')
        y -= 0.10
    if len(metrics['exercise_stats']) > 8:
        ax.text(0.08, y, f"...and {len(metrics['exercise_stats'])-8} more exercises", color=SUB, fontsize=12, ha='left')
    save(fig, 'card4_list.png')


def card_table(metrics):
    fig, ax = base_fig()
    ax.text(0.5, 0.9, "Exercise table", ha='center', color=TEXT, fontsize=18, weight='bold')
    columns = ['Exercise', 'Sets', 'Reps', 'Volume']
    rows = []
    for ex in metrics['exercise_stats'][:6]:
        rows.append([ex['name'], ex['sets'], ex['reps'], fmt_kg(ex['volume'])])
    table = ax.table(cellText=rows, colLabels=columns, loc='center')
    table.scale(1, 1.6)
    table.auto_set_font_size(False)
    table.set_fontsize(10)
    for (r, c), cell in table.get_celld().items():
        cell.set_edgecolor('#1E293B')
        cell.set_facecolor('#0B1224' if r > 0 else DARK_BG)
        cell.get_text().set_color(TEXT if r > 0 else SUB)
    ax.axis('off')
    save(fig, 'card5_muscle.png')


def card_summary(metrics):
    fig, ax = base_fig()
    ax.text(0.08, 0.9, "Workout summary", color=TEXT, fontsize=18, weight='bold', ha='left')
    rows = [
        ("Duration", fmt_duration(metrics['duration_min'])),
        ("Volume", fmt_kg(metrics['volume'])),
        ("Exercises", f"{metrics['exercises']}"),
        ("Sets", f"{metrics['sets']}"),
        ("Total reps", f"{metrics['total_reps']}")
    ]
    y = 0.78
    for label, val in rows:
        ax.text(0.08, y, label, color=SUB, fontsize=12, ha='left')
        ax.text(0.40, y, val, color=TEXT, fontsize=14, ha='left', weight='bold')
        y -= 0.08
    save(fig, 'card6_summary.png')


def main():
    user, workout, session_meta = load_session()
    metrics = calc_metrics(workout, session_meta)
    card_hero(metrics, session_meta)
    card_stats(metrics)
    card_radar(workout, metrics)
    card_list(workout, metrics)
    card_table(metrics)
    card_summary(metrics)
    print(f"Generated 6 cards in {OUTPUT_DIR}")
    if EXPO_ASSETS.exists():
        for png in OUTPUT_DIR.glob('card*.png'):
            shutil.copy2(png, EXPO_ASSETS / png.name)
        print(f"Copied to Expo assets: {EXPO_ASSETS}")


if __name__ == '__main__':
    main()
