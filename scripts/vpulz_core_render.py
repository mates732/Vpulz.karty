import matplotlib.pyplot as plt
import numpy as np

def generate_vpulz_card(session_name, workout_data, user_stats):
    """
    Renders a high-fidelity, minimalist B&W workout summary card.
    """
    # 1. Logic: Calculate Metrics
    total_volume = sum(ex['weight'] * ex['reps'] * ex['sets'] for ex in workout_data)
    exercises = [ex['name'] for ex in workout_data]
    intensities = [ex['intensity'] for ex in workout_data]  # Scale 1-10

    # 2. Presentation: Setup Figure (B&W Palette)
    plt.style.use('dark_background')
    fig, ax = plt.subplots(figsize=(6, 10), facecolor='black')
    ax.set_facecolor('black')

    # Remove all axes/spines for the "App Card" look
    ax.axis('off')

    # 3. Branding & Header
    spaced_header = ' '.join(list("VPULZ — PERFORMANCE"))
    plt.text(0.5, 0.95, spaced_header, color='white', fontsize=12,
             ha='center', weight='light')
    plt.text(0.5, 0.92, session_name.upper(), color='white', fontsize=18,
             ha='center', weight='bold')

    # 4. Hero Metric: TOTAL VOLUME
    plt.text(0.5, 0.80, f"{total_volume:,} KG", color='white', fontsize=64,
             ha='center', weight='black')
    spaced_label = ' '.join(list("TOTAL VOLUME"))
    plt.text(0.5, 0.74, spaced_label, color='#888888', fontsize=10,
             ha='center', weight='bold')

    # 5. Visualizer: Intensity Bars (Minimalist Grid) with dotted background and solid active bar
    y_pos = np.linspace(0.2, 0.6, len(exercises))
    bar_height = 0.03
    bg_width = 0.5
    for i, (name, intensity) in enumerate(zip(exercises, intensities)):
        # Exercise Label
        plt.text(0.05, y_pos[i], name.upper(), color='white', fontsize=9, weight='medium')
        # Background Bar (stippled / dotted hatch)
        ax.add_patch(plt.Rectangle((0.4, y_pos[i]-bar_height/2), bg_width, bar_height,
                                   facecolor='none', edgecolor='#1A1A1A', hatch='...', linewidth=0.8))
        # Active Intensity Bar (solid white)
        active_width = (intensity / 10) * bg_width
        ax.add_patch(plt.Rectangle((0.4, y_pos[i]-bar_height/2), active_width, bar_height,
                                   facecolor='white', edgecolor='white', linewidth=0))

    # 6. Footer: Athlete Metadata (dynamic)
    footer_text = (
        f"ATHLETE: {user_stats['height']}CM | {user_stats['weight']}KG | "
        f"STATUS: {user_stats.get('phase', 'PPL').upper()}"
    )
    plt.text(0.5, 0.05, footer_text, color='#555555', fontsize=8, ha='center', family='monospace')

    # Save output
    plt.savefig('vpulz_share_card.png', dpi=300, bbox_inches='tight', facecolor='black')
    print(f"Success: Card generated with {total_volume}kg total volume.")


# --- SIMULATION DATA ---
if __name__ == "__main__":
    # Pull session for PPL split, exact 8,500 kg volume
    pull_workout = [
        {"name": "Deadlift", "sets": 3, "reps": 5, "weight": 160, "intensity": 9},   # 2,400 kg
        {"name": "Bent-Over Row", "sets": 4, "reps": 8, "weight": 80, "intensity": 8},  # 2,560 kg
        {"name": "Weighted Pull-Up", "sets": 4, "reps": 6, "weight": 35, "intensity": 8}, # 840 kg
        {"name": "Lat Pulldown", "sets": 3, "reps": 10, "weight": 63, "intensity": 7},   # 1,890 kg
        {"name": "Face Pull", "sets": 3, "reps": 15, "weight": 18, "intensity": 6},      #   810 kg
    ]

    athlete_stats = {"height": 198, "weight": 120, "phase": "PPL"}

    generate_vpulz_card("Pull Session", pull_workout, athlete_stats)