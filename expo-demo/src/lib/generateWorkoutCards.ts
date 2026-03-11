/**
 * generateWorkoutCards.ts
 * Transforms raw session data into a fully-populated WorkoutSummaryData object
 * used by all post-workout card components.
 */

import type { ExerciseEntry, MuscleLoad, WorkoutSummaryData } from '../components/postWorkout/core/types';

// ─── Input types ─────────────────────────────────────────────────────────────

export interface RawSet {
  reps: number;
  weight: number;
  notes?: string;
}

export interface RawExercise {
  name: string;
  sets: RawSet[];
}

export interface RawSession {
  dateLabel: string;
  durationSec: number;
  exercises: RawExercise[];
  /** Volume from the previous session — used for Progress Delta calculation */
  prevVolume?: number;
  /** Stored PR values per exercise name (key = lowercased name, value = previous best weight) */
  prRecord?: Record<string, number>;
}

// ─── Muscle mapping ──────────────────────────────────────────────────────────

const MUSCLE_MAP: Array<{ keywords: string[]; muscle: MuscleLoad['muscle'] }> = [
  { keywords: ['bench', 'chest', 'pec', 'fly', 'press'], muscle: 'chest' },
  { keywords: ['row', 'pull', 'lat', 'deadlift'], muscle: 'back' },
  { keywords: ['curl', 'bicep'], muscle: 'biceps' },
  { keywords: ['dip', 'pushdown', 'tricep', 'skull', 'extension'], muscle: 'triceps' },
  { keywords: ['shoulder', 'overhead', 'lateral', 'ohp', 'raise', 'shrug'], muscle: 'shoulders' },
  { keywords: ['squat', 'leg press', 'lunge', 'leg curl', 'rdl', 'leg extension'], muscle: 'legs' },
  { keywords: ['hip thrust', 'glute', 'kickback'], muscle: 'glutes' },
  { keywords: ['calf raise', 'calf'], muscle: 'calves' },
  { keywords: ['plank', 'crunch', 'sit', 'core', 'ab', 'rollout'], muscle: 'core' },
];

function resolveMusle(name: string): MuscleLoad['muscle'] {
  const lower = name.toLowerCase();
  return (
    MUSCLE_MAP.find(({ keywords }) => keywords.some((k) => lower.includes(k)))?.muscle ?? 'core'
  );
}

// ─── Intensity score ─────────────────────────────────────────────────────────

/**
 * Heuristic 0–10 score based on:
 *  - Sets/min density (weight: 40 %)
 *  - Volume per minute (weight: 35 %)
 *  - PR bonus (weight: 25 %)
 */
function calcIntensityScore(
  totalVolume: number,
  totalSets: number,
  durationMin: number,
  hasPr: boolean,
): number {
  const density = Math.min(totalSets / durationMin, 1.2) / 1.2; // ≥1.2 sets/min = max
  const volPerMin = Math.min(totalVolume / durationMin, 250) / 250;
  const prBonus = hasPr ? 1 : 0;
  const raw = density * 4 + volPerMin * 3.5 + prBonus * 2.5;
  return Math.round(Math.min(raw, 10) * 10) / 10;
}

// ─── Main function ────────────────────────────────────────────────────────────

export function generateWorkoutCards(session: RawSession): WorkoutSummaryData {
  const durationMin = Math.max(1, Math.round(session.durationSec / 60));

  // ── Per-exercise processing ──────────────────────────────────────────────
  let totalVolume = 0;
  let totalSets = 0;
  let totalReps = 0;
  let topSetWeight = 0;
  let topSetExercise = '';
  const prs: WorkoutSummaryData['prs'] = [];
  const exerciseList: ExerciseEntry[] = [];
  const muscleTotals: Record<MuscleLoad['muscle'], number> = {
    chest: 0, back: 0, biceps: 0, triceps: 0,
    shoulders: 0, legs: 0, glutes: 0, calves: 0, core: 0,
  };

  for (const ex of session.exercises) {
    const muscle = resolveMusle(ex.name);
    let exVol = 0;
    let exTopWeight = 0;
    let exTotalReps = 0;

    for (const s of ex.sets) {
      const vol = s.reps * s.weight;
      exVol += vol;
      exTotalReps += s.reps;
      if (s.weight > exTopWeight) exTopWeight = s.weight;
    }

    totalVolume += exVol;
    totalSets += ex.sets.length;
    totalReps += exTotalReps;
    muscleTotals[muscle] += exVol;

    // Global top set
    if (exTopWeight > topSetWeight) {
      topSetWeight = exTopWeight;
      topSetExercise = ex.name;
    }

    // PR detection
    const prevBest = session.prRecord?.[ex.name.toLowerCase()] ?? 0;
    if (exTopWeight > prevBest) {
      prs.push({
        exerciseName: ex.name,
        oldWeight: prevBest,
        newWeight: exTopWeight,
      });
    }

    exerciseList.push({
      name: ex.name,
      topWeight: exTopWeight,
      unit: 'kg',
    });
  }

  // ── Muscle loads ─────────────────────────────────────────────────────────
  const muscleLoads: MuscleLoad[] = (Object.keys(muscleTotals) as MuscleLoad['muscle'][])
    .filter((m) => muscleTotals[m] > 0)
    .map((m) => ({ muscle: m, volume: muscleTotals[m] }))
    .sort((a, b) => b.volume - a.volume);

  // ── Progress delta (last4Volumes) ────────────────────────────────────────
  const baseline = session.prevVolume && session.prevVolume > 0 ? session.prevVolume : totalVolume;
  const last4Volumes = [
    Math.round(baseline * 0.85),
    Math.round(baseline * 0.92),
    Math.round(baseline * 0.97),
    baseline,
  ];

  // ── Dominant muscle group label ───────────────────────────────────────────
  const dominantMuscle = muscleLoads[0]?.muscle ?? 'core';
  const MUSCLE_LABELS: Record<MuscleLoad['muscle'], string> = {
    chest: 'Push', back: 'Pull', biceps: 'Arms', triceps: 'Arms',
    shoulders: 'Shoulders', legs: 'Legs', glutes: 'Glutes', calves: 'Legs', core: 'Core',
  };

  // ── Estimated calories (MET ≈ 5 for resistance training, 75 kg avg) ───────
  const caloriesEstimated = Math.round(5 * 75 * (durationMin / 60));

  const intensityScore = calcIntensityScore(totalVolume, totalSets, durationMin, prs.length > 0);

  return {
    workoutName: 'Workout Session',
    date: session.dateLabel,
    durationMinutes: durationMin,
    totalVolume,
    totalSets,
    exercisesCount: session.exercises.length,
    muscleLoads,
    prs,
    last4Volumes,
    // ── optional rich fields ──────────────────────────────────────────────
    totalReps,
    topSetExercise,
    topSetWeight,
    muscleGroup: MUSCLE_LABELS[dominantMuscle],
    workoutType: prs.length > 0 ? 'Strength' : 'Hypertrophy',
    caloriesEstimated,
    intensityScore,
    exerciseList,
  };
}
