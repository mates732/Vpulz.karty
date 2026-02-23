ROLE: Senior Full-Stack Engineer & Lead UI Designer
CONTEXT: Refactoring Vpulz (High-Performance Fitness OS)
OBJECTIVE: Create a functional Python-based Workout Tracker Sandbox and a Brutalist B&W Share Card UI.

1. DATA ENGINE (The Tracker)
- Build a state-driven simulation for a "Pull Day" workout for a 120kg, 198cm athlete.
- Interactive input loop in Python for {Exercise, Sets, Reps, Weight}.
- Validation: calculate Total Volume and Relative Intensity.
- Target: sample session reaching exactly 8,500 KG volume to test the scale.

2. VISUAL SPECIFICATION (The Share Card)
- Identity: Monochrome Swiss-Precision; no gradients/blue tones.
- Palette: Deep Black (#000000), Pure White (#FFFFFF), Ghost Grey (#1A1A1A).
- Typography: Bold Sans-Serif for the 8,500 KG hero metric; Monospace for technical data.
- Components: HERO (massive volume), PERFORMANCE GRAPH (vertical bars with stippled capacity and solid actual load), METADATA FOOTER ("STATUS: MAINTENANCE | 198CM | 120KG" in a 1px border box).

3. TECHNICAL OUTPUT
- Provide Python code for the Interactive Tracker terminal script.
- Provide Matplotlib/Rendering code that generates the PNG card.
- Use a high-density layout (300 DPI) for professional reports.

Quick install instructions for the renderer

1) If you don't have Python installed
- Download and install from https://www.python.org/downloads/windows/
- During setup check "Add Python to PATH" (important)

2) From PowerShell (recommended):
cd "C:\Users\Matyáš\generace karet\scripts"
.\install_deps.ps1

3) From Command Prompt (or double-click):
cd "C:\Users\Matyáš\generace karet\scripts"
install_deps.bat

4) If `python` is not recognized after installing
- Close and reopen the terminal
- Try `py -3 -m pip install -r requirements.txt` (if the py launcher exists)
- Ensure "Add Python to PATH" was selected in installer, or add Python to PATH manually

5) Run the renderer
python vpulz_core_render.py

If any step fails, copy the full terminal output here and I'll help further.
