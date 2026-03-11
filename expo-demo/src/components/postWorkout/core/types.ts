export type MuscleGroup =
  | 'chest'
  | 'back'
  | 'biceps'
  | 'triceps'
  | 'shoulders'
  | 'legs'
  | 'glutes'
  | 'calves'
  | 'core';

export interface MuscleLoad {
  muscle: MuscleGroup;
  volume: number;
}

export interface ExerciseEntry {
  name: string;
  topWeight: number;
  unit: string;
}

export interface WorkoutSummaryData {
  /* ── required (existing) ─────────────────────────── */
  workoutName: string;
  date: string;
  durationMinutes: number;
  totalVolume: number;
  totalSets: number;
  exercisesCount: number;
  muscleLoads: MuscleLoad[];
  prs: {
    exerciseName: string;
    oldWeight: number;
    newWeight: number;
  }[];
  last4Volumes: number[];

  /* ── optional (new — card-specific) ──────────────── */
  totalReps?: number;
  topSetExercise?: string;
  topSetWeight?: number;
  muscleGroup?: string;
  workoutType?: string;
  caloriesEstimated?: number;
  streakDays?: number;
  avgRestTime?: number;
  intensityScore?: number;
  exerciseList?: ExerciseEntry[];
}

export type PostWorkoutCardType =
  | 'dashboard'
  | 'progression'
  | 'volume'
  | 'record'
  | 'stack'
  | 'intensity';

export interface PerformanceScoreResult {
  score: number;
  volumeScore: number;
  density: number;
  setsPerMinute: number;
  prBonus: number;
}

export interface DensityResult {
  density: number;
  setsPerHour: number;
}

export interface PRPercentageResult {
  exerciseName: string;
  oldWeight: number;
  newWeight: number;
  percentage: number;
}

export interface VolumeTrendResult {
  average: number;
  differencePercent: number;
  direction: 'up' | 'down' | 'flat';
}

export interface ComparisonResult {
  label: string;
  referenceWeight: number;
  ratio: number;
}