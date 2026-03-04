import {
  getPrimaryMuscleForExercise,
  resolveExerciseMuscleWeights,
} from "./exerciseMuscleMap";
import type {
  BodyHighlight,
  BodyRegionIntensity,
  ExercisePerformance,
  ExerciseSet,
  MuscleKey,
  MuscleLoad,
  TopSetInsight,
  WorkoutSessionInput,
} from "./types";

const ALL_MUSCLES: MuscleKey[] = [
  "chest",
  "upper-chest",
  "lats",
  "upper-back",
  "traps",
  "rear-delts",
  "front-delts",
  "side-delts",
  "biceps",
  "triceps",
  "forearms",
  "abs",
  "obliques",
  "quads",
  "hamstrings",
  "glutes",
  "calves",
];

const MUSCLE_TO_REGION: Record<MuscleKey, { plane: "front" | "back"; region: string }> = {
  chest: { plane: "front", region: "chest" },
  "upper-chest": { plane: "front", region: "upper_chest" },
  lats: { plane: "back", region: "lats" },
  "upper-back": { plane: "back", region: "upper_back" },
  traps: { plane: "back", region: "traps" },
  "rear-delts": { plane: "back", region: "rear_delts" },
  "front-delts": { plane: "front", region: "front_delts" },
  "side-delts": { plane: "front", region: "side_delts" },
  biceps: { plane: "front", region: "biceps" },
  triceps: { plane: "back", region: "triceps" },
  forearms: { plane: "front", region: "forearms" },
  abs: { plane: "front", region: "abs" },
  obliques: { plane: "front", region: "obliques" },
  quads: { plane: "front", region: "quads" },
  hamstrings: { plane: "back", region: "hamstrings" },
  glutes: { plane: "back", region: "glutes" },
  calves: { plane: "back", region: "calves" },
};

function initMuscleRecord(): Record<MuscleKey, number> {
  return ALL_MUSCLES.reduce(
    (acc, muscle) => {
      acc[muscle] = 0;
      return acc;
    },
    {} as Record<MuscleKey, number>,
  );
}

function setLoadScore(set: ExerciseSet): number {
  return Math.max(set.weightKg, 0) * Math.max(set.reps, 0);
}

function totalExerciseLoad(exercise: ExercisePerformance): number {
  return exercise.sets.reduce((sum, set) => sum + setLoadScore(set), 0);
}

export function aggregateMuscleLoad(session: WorkoutSessionInput): MuscleLoad {
  const totals = initMuscleRecord();

  for (const exercise of session.exercises) {
    const exerciseLoad = totalExerciseLoad(exercise);
    const weights = resolveExerciseMuscleWeights(exercise.name);

    for (const [muscle, share] of Object.entries(weights) as Array<[MuscleKey, number]>) {
      totals[muscle] += exerciseLoad * share;
    }
  }

  const maxValue = Math.max(...Object.values(totals), 1);
  const normalized = initMuscleRecord();
  for (const muscle of ALL_MUSCLES) {
    normalized[muscle] = totals[muscle] / maxValue;
  }

  return { totals, normalized };
}

export function findTopSet(session: WorkoutSessionInput): {
  exerciseName: string;
  set: ExerciseSet;
} | null {
  let candidate: { exerciseName: string; set: ExerciseSet } | null = null;

  for (const exercise of session.exercises) {
    for (const set of exercise.sets) {
      if (!candidate) {
        candidate = { exerciseName: exercise.name, set };
        continue;
      }

      const candidate1RM = estimateOneRepMax(candidate.set.weightKg, candidate.set.reps);
      const current1RM = estimateOneRepMax(set.weightKg, set.reps);

      if (current1RM > candidate1RM) {
        candidate = { exerciseName: exercise.name, set };
      }
    }
  }

  return candidate;
}

export function estimateOneRepMax(weightKg: number, reps: number): number {
  const safeReps = Math.max(reps, 1);
  const value = weightKg * (1 + safeReps / 30);
  return Math.round(value * 10) / 10;
}

export function getTopSetInsight(session: WorkoutSessionInput): TopSetInsight | null {
  const top = findTopSet(session);
  if (!top) {
    return null;
  }

  return {
    exerciseName: top.exerciseName,
    weightKg: top.set.weightKg,
    reps: top.set.reps,
    estimatedOneRepMax: estimateOneRepMax(top.set.weightKg, top.set.reps),
    primaryMuscle: getPrimaryMuscleForExercise(top.exerciseName),
  };
}

function toRegionIntensity(region: string, intensity: number): BodyRegionIntensity {
  return {
    region,
    intensity: Math.max(0, Math.min(1, intensity)),
  };
}

export function toBodyHighlight(load: MuscleLoad): BodyHighlight {
  const front: BodyRegionIntensity[] = [];
  const back: BodyRegionIntensity[] = [];

  const dominant = Object.entries(load.normalized).sort((a, b) => b[1] - a[1])[0] as
    | [MuscleKey, number]
    | undefined;

  for (const [muscle, intensity] of Object.entries(load.normalized) as Array<[
    MuscleKey,
    number,
  ]>) {
    if (intensity <= 0.05) {
      continue;
    }

    const map = MUSCLE_TO_REGION[muscle];
    if (map.plane === "front") {
      front.push(toRegionIntensity(map.region, intensity));
    } else {
      back.push(toRegionIntensity(map.region, intensity));
    }
  }

  return {
    front,
    back,
    primaryMuscle: dominant?.[0],
    primaryRegion: dominant ? MUSCLE_TO_REGION[dominant[0]].region : undefined,
  };
}
