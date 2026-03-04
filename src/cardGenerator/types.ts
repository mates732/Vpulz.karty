export type WorkoutType =
  | "push"
  | "pull"
  | "legs"
  | "upper"
  | "full-body"
  | "conditioning";

export type MuscleKey =
  | "chest"
  | "upper-chest"
  | "lats"
  | "upper-back"
  | "traps"
  | "rear-delts"
  | "front-delts"
  | "side-delts"
  | "biceps"
  | "triceps"
  | "forearms"
  | "abs"
  | "obliques"
  | "quads"
  | "hamstrings"
  | "glutes"
  | "calves";

export interface ExerciseSet {
  reps: number;
  weightKg: number;
}

export interface ExercisePerformance {
  name: string;
  sets: ExerciseSet[];
}

export interface WorkoutSessionInput {
  id?: string;
  workoutName?: string;
  startedAtISO: string;
  durationMinutes: number;
  exercises: ExercisePerformance[];
}

export interface WorkoutClassification {
  type: WorkoutType;
  confidence: number;
  reasons: string[];
}

export interface MuscleLoad {
  totals: Record<MuscleKey, number>;
  normalized: Record<MuscleKey, number>;
}

export interface BodyRegionIntensity {
  region: string;
  intensity: number;
}

export interface BodyHighlight {
  front: BodyRegionIntensity[];
  back: BodyRegionIntensity[];
  primaryRegion?: string;
  primaryMuscle?: MuscleKey;
}

export interface TopSetInsight {
  exerciseName: string;
  weightKg: number;
  reps: number;
  estimatedOneRepMax: number;
  primaryMuscle?: MuscleKey;
}

export type CardSlotKind =
  | "overview"
  | "focus-muscle"
  | "muscle-distribution"
  | "performance"
  | "progress"
  | "summary";

export interface CardBlueprintSlot {
  position: 1 | 2 | 3 | 4 | 5 | 6;
  kind: CardSlotKind;
  title: string;
}

export interface CardBlueprint {
  workoutType: WorkoutType;
  slots: CardBlueprintSlot[];
}

export interface OverviewCardPayload {
  kind: "overview";
  sessionLabel: string;
  workoutName: string;
  durationMinutes: number;
  totalVolumeKg: number;
  totalSets: number;
  totalExercises: number;
  topSet: TopSetInsight | null;
  highlightedBody: BodyHighlight;
}

export interface FocusMusclePayload {
  kind: "focus-muscle";
  primaryMuscle?: MuscleKey;
  loadShare: number;
}

export interface MuscleDistributionPayload {
  kind: "muscle-distribution";
  distribution: Array<{ muscle: MuscleKey; value: number }>;
}

export interface PerformancePayload {
  kind: "performance";
  intensityScore: number;
  bestLift1RM: number;
}

export interface ProgressPayload {
  kind: "progress";
  message: string;
}

export interface SummaryPayload {
  kind: "summary";
  workoutType: WorkoutType;
  confidence: number;
}

export type CardPayload =
  | OverviewCardPayload
  | FocusMusclePayload
  | MuscleDistributionPayload
  | PerformancePayload
  | ProgressPayload
  | SummaryPayload;

export interface GeneratedCard {
  position: 1 | 2 | 3 | 4 | 5 | 6;
  kind: CardSlotKind;
  title: string;
  payload: CardPayload;
}

export interface GeneratedCardSet {
  version: "v1";
  generatedAtISO: string;
  workoutType: WorkoutType;
  cards: GeneratedCard[];
  validation: {
    valid: boolean;
    errors: string[];
  };
}

export interface CardSetGenerationInput {
  session: WorkoutSessionInput;
  preferredWorkoutType?: WorkoutType;
}

export type ExerciseMuscleMap = Record<string, Partial<Record<MuscleKey, number>>>;
