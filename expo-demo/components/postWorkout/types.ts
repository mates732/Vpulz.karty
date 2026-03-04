export type CardType =
  | "volume-comparison"
  | "body-meter"
  | "pr"
  | "performance-score"
  | "session-summary"
  | "intensity-stats";

export interface MuscleDistribution {
  chest: number;
  back: number;
  legs: number;
}

export interface PostWorkoutData {
  type: CardType;
  workoutName: string;
  date: string;
  duration: number;
  totalVolume: number;
  totalSets: number;
  avgWeight: number;

  comparisonLabel?: string;
  comparisonImage?: any;

  prExercise?: string;
  prWeight?: number;
  prReps?: number;

  muscleDistribution?: MuscleDistribution;

  performanceScore?: number;

  cardBackgroundImage?: any;
  sessionLabel?: string;
  topSetExercise?: string;
  topSetWeightKg?: number;
  topSetReps?: number;
  highlightedMuscle?: string;
  highlightedMuscleIntensity?: number;
  
  intensity?: number;
  volumeGain?: number;
}
