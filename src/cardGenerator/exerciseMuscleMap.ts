import type { ExerciseMuscleMap, MuscleKey } from "./types";

const DEFAULT_MUSCLE_WEIGHTS: Partial<Record<MuscleKey, number>> = {
  abs: 0.5,
  quads: 0.5,
};

export const EXERCISE_MUSCLE_MAP: ExerciseMuscleMap = {
  squat: { quads: 0.45, glutes: 0.3, hamstrings: 0.2, abs: 0.05 },
  "front squat": { quads: 0.55, glutes: 0.2, abs: 0.15, hamstrings: 0.1 },
  deadlift: { hamstrings: 0.3, glutes: 0.25, "upper-back": 0.2, lats: 0.15, traps: 0.1 },
  "romanian deadlift": { hamstrings: 0.55, glutes: 0.35, "upper-back": 0.1 },
  "bench press": { chest: 0.6, triceps: 0.25, "front-delts": 0.15 },
  "incline bench press": { "upper-chest": 0.45, chest: 0.25, triceps: 0.2, "front-delts": 0.1 },
  "overhead press": { "front-delts": 0.5, triceps: 0.3, "side-delts": 0.2 },
  "lat pulldown": { lats: 0.6, biceps: 0.25, "upper-back": 0.15 },
  "barbell row": { "upper-back": 0.45, lats: 0.25, biceps: 0.2, "rear-delts": 0.1 },
  "pull up": { lats: 0.55, biceps: 0.25, "upper-back": 0.2 },
  "leg press": { quads: 0.55, glutes: 0.25, hamstrings: 0.2 },
  "walking lunge": { quads: 0.4, glutes: 0.35, hamstrings: 0.2, calves: 0.05 },
  "leg extension": { quads: 0.9, abs: 0.1 },
  "hamstring curl": { hamstrings: 0.85, calves: 0.15 },
  "calf raise": { calves: 0.95, quads: 0.05 },
  "triceps pushdown": { triceps: 0.9, "front-delts": 0.1 },
  "biceps curl": { biceps: 0.85, forearms: 0.15 },
};

function normalizeWeights(
  weights: Partial<Record<MuscleKey, number>>,
): Partial<Record<MuscleKey, number>> {
  const entries = Object.entries(weights) as Array<[MuscleKey, number]>;
  const total = entries.reduce((sum, [, value]) => sum + Math.max(value, 0), 0);

  if (total <= 0) {
    return { ...DEFAULT_MUSCLE_WEIGHTS };
  }

  const normalized: Partial<Record<MuscleKey, number>> = {};
  for (const [muscle, value] of entries) {
    normalized[muscle] = Math.max(value, 0) / total;
  }
  return normalized;
}

export function canonicalizeExerciseName(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[()_]/g, " ")
    .replace(/\s+/g, " ");
}

export function resolveExerciseMuscleWeights(
  exerciseName: string,
): Partial<Record<MuscleKey, number>> {
  const key = canonicalizeExerciseName(exerciseName);
  const exact = EXERCISE_MUSCLE_MAP[key];

  if (exact) {
    return normalizeWeights(exact);
  }

  const partialMatch = Object.keys(EXERCISE_MUSCLE_MAP).find(
    (known) => key.includes(known) || known.includes(key),
  );

  if (partialMatch) {
    return normalizeWeights(EXERCISE_MUSCLE_MAP[partialMatch]);
  }

  return { ...DEFAULT_MUSCLE_WEIGHTS };
}

export function getPrimaryMuscleForExercise(exerciseName: string): MuscleKey {
  const weights = resolveExerciseMuscleWeights(exerciseName);
  const sorted = Object.entries(weights).sort((a, b) => (b[1] ?? 0) - (a[1] ?? 0));
  const [muscle] = sorted[0] as [MuscleKey, number] | undefined;
  return muscle ?? "quads";
}
