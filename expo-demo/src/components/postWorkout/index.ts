export type {
  ExerciseEntry,
  MuscleGroup,
  MuscleLoad,
  PerformanceScoreResult,
  PostWorkoutCardType,
  DensityResult,
  PRPercentageResult,
  VolumeTrendResult,
  ComparisonResult,
  WorkoutSummaryData,
} from './core/types';

export { PostWorkoutCard } from './PostWorkoutCard';
export { PostWorkoutCarousel } from './PostWorkoutCarousel';
export { CardContainer } from './CardContainer';
export { theme } from './core/theme';

export { DashboardCard } from './cards/DashboardCard';
export { ProgressionCard } from './cards/ProgressionCard';
export { VolumeCard } from './cards/VolumeCard';
export { RecordCard } from './cards/RecordCard';
export { StackCard } from './cards/StackCard';
export { IntensityCard } from './cards/IntensityCard';
export { VpulzShareCardTx } from './cards/VpulzShareCardTx';


export {
  calculateBodyImpactRows,
  calculateDensity,
  calculatePerformanceBand,
  calculatePerformanceScore,
  calculatePRPercentage,
  calculateVolumeTrend,
  calculateVolumeComparison,
  safeAverage,
} from './core/calculations';

export { mockWorkoutSummaryData } from './mockData';
export {
  performanceCardData,
  volumeCardData,
  bodyCardData,
  prCardData,
  densityCardData,
  trendCardData,
} from './mockData';
export { comparisonWeights, muscleColors, muscleLabels, performanceBandColors, trendColors } from './core/muscleConfig';
