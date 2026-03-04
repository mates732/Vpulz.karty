import { getTopSetInsight } from "./muscleAggregation";
import type {
  BodyHighlight,
  CardBlueprint,
  CardBlueprintSlot,
  CardPayload,
  GeneratedCard,
  MuscleLoad,
  WorkoutClassification,
  WorkoutSessionInput,
} from "./types";

interface BuildContext {
  session: WorkoutSessionInput;
  classification: WorkoutClassification;
  muscleLoad: MuscleLoad;
  bodyHighlight: BodyHighlight;
}

function getTotalSets(session: WorkoutSessionInput): number {
  return session.exercises.reduce((sum, exercise) => sum + exercise.sets.length, 0);
}

function getTotalVolume(session: WorkoutSessionInput): number {
  return Math.round(
    session.exercises.reduce(
      (sum, exercise) =>
        sum +
        exercise.sets.reduce((exerciseSum, set) => exerciseSum + set.weightKg * set.reps, 0),
      0,
    ),
  );
}

function buildOverviewPayload(context: BuildContext): CardPayload {
  const { session, bodyHighlight } = context;
  return {
    kind: "overview",
    sessionLabel: "VPULZ SESSION",
    workoutName: session.workoutName ?? "Workout Session",
    durationMinutes: session.durationMinutes,
    totalVolumeKg: getTotalVolume(session),
    totalSets: getTotalSets(session),
    totalExercises: session.exercises.length,
    topSet: getTopSetInsight(session),
    highlightedBody: bodyHighlight,
  };
}

function buildFocusMusclePayload(context: BuildContext): CardPayload {
  const { bodyHighlight, muscleLoad } = context;
  const primaryMuscle = bodyHighlight.primaryMuscle;
  const loadShare = primaryMuscle ? muscleLoad.normalized[primaryMuscle] ?? 0 : 0;

  return {
    kind: "focus-muscle",
    primaryMuscle,
    loadShare: Number(loadShare.toFixed(3)),
  };
}

function buildDistributionPayload(context: BuildContext): CardPayload {
  const distribution = Object.entries(context.muscleLoad.normalized)
    .map(([muscle, value]) => ({ muscle: muscle as keyof typeof context.muscleLoad.normalized, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 6)
    .map((item) => ({ muscle: item.muscle, value: Number(item.value.toFixed(3)) }));

  return {
    kind: "muscle-distribution",
    distribution,
  };
}

function buildPerformancePayload(context: BuildContext): CardPayload {
  const topSet = getTopSetInsight(context.session);
  const intensityScore = Math.round(
    (context.classification.confidence * 60 + (topSet?.estimatedOneRepMax ?? 0) * 0.25) * 10,
  ) / 10;

  return {
    kind: "performance",
    intensityScore,
    bestLift1RM: topSet?.estimatedOneRepMax ?? 0,
  };
}

function buildProgressPayload(context: BuildContext): CardPayload {
  return {
    kind: "progress",
    message: `Detected training profile: ${context.classification.type}`,
  };
}

function buildSummaryPayload(context: BuildContext): CardPayload {
  return {
    kind: "summary",
    workoutType: context.classification.type,
    confidence: Number(context.classification.confidence.toFixed(3)),
  };
}

function buildPayloadForSlot(slot: CardBlueprintSlot, context: BuildContext): CardPayload {
    return buildOverviewPayload(context);
}

export function buildCardsFromBlueprint(
  blueprint: CardBlueprint,
  context: BuildContext,
): GeneratedCard[] {
  return blueprint.slots
    .slice()
    .sort((a, b) => a.position - b.position)
    .map((slot) => ({
      position: slot.position,
      kind: slot.kind,
      title: slot.title,
      payload: buildPayloadForSlot(slot, context),
    }));
}
