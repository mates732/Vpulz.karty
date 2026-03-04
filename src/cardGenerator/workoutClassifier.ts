import { aggregateMuscleLoad } from "./muscleAggregation";
import type { WorkoutClassification, WorkoutSessionInput, WorkoutType } from "./types";

const clamp01 = (value: number) => Math.max(0, Math.min(1, value));

export function classifyWorkoutType(session: WorkoutSessionInput): WorkoutClassification {
  const load = aggregateMuscleLoad(session);

  const pushScore =
    load.normalized.chest +
    load.normalized["upper-chest"] +
    load.normalized["front-delts"] +
    load.normalized["side-delts"] +
    load.normalized.triceps;

  const pullScore =
    load.normalized.lats +
    load.normalized["upper-back"] +
    load.normalized.traps +
    load.normalized["rear-delts"] +
    load.normalized.biceps;

  const legsScore =
    load.normalized.quads +
    load.normalized.hamstrings +
    load.normalized.glutes +
    load.normalized.calves;

  const conditioningScore = load.normalized.abs + load.normalized.obliques + load.normalized.forearms;
  const upperScore = pushScore + pullScore;

  const leaderboard: Array<[WorkoutType, number]> = [
    ["push", pushScore],
    ["pull", pullScore],
    ["legs", legsScore],
    ["conditioning", conditioningScore],
    ["upper", upperScore],
    ["full-body", pushScore + pullScore + legsScore],
  ].sort((a, b) => b[1] - a[1]);

  const [bestType, bestRaw] = leaderboard[0];
  const secondRaw = leaderboard[1]?.[1] ?? 0;

  const reasons: string[] = [];
  reasons.push(`Dominant score: ${bestType} (${bestRaw.toFixed(2)})`);
  reasons.push(`Gap to next: ${(bestRaw - secondRaw).toFixed(2)}`);

  let resolvedType: WorkoutType = bestType;

  if (legsScore > 1.1 && pushScore > 0.9 && pullScore > 0.9) {
    resolvedType = "full-body";
    reasons.push("High combined upper + lower body contribution.");
  } else if (upperScore > 1.8 && legsScore < 0.9) {
    resolvedType = "upper";
    reasons.push("Upper-body dominant with low lower-body share.");
  }

  const confidence = clamp01(0.45 + (bestRaw - secondRaw) / 2);

  return {
    type: resolvedType,
    confidence,
    reasons,
  };
}

export function resolveWorkoutType(
  session: WorkoutSessionInput,
  preferredWorkoutType?: WorkoutType,
): WorkoutClassification {
  if (preferredWorkoutType) {
    return {
      type: preferredWorkoutType,
      confidence: 1,
      reasons: ["Workout type overridden by preferredWorkoutType."],
    };
  }

  return classifyWorkoutType(session);
}
