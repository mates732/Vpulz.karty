import type {
  ComparisonResult,
  DensityResult,
  MuscleGroup,
  PRPercentageResult,
  PerformanceScoreResult,
  VolumeTrendResult,
  WorkoutSummaryData,
} from './types';
import { muscleColors, muscleLabels, performanceBandColors } from './muscleConfig';

const SCORE_VOLUME_WEIGHT = 45;
const SCORE_DENSITY_WEIGHT = 35;
const SCORE_INTENSITY_WEIGHT = 20;
const SCORE_PR_BONUS_PER_PR = 3;
const SCORE_DENSITY_REFERENCE = 12;
const SCORE_INTENSITY_REFERENCE = 0.9;
const SCORE_DENSITY_CAP = 1.8;
const SCORE_INTENSITY_CAP = 1.5;

const COMPARISON_WEIGHTS: ReadonlyArray<{ label: string; weight: number }> = [
  { label: 'African Elephant', weight: 6000 },
  { label: 'Pickup Truck', weight: 2500 },
  { label: 'Car', weight: 1500 },
  { label: 'Motorcycle', weight: 200 },
];

export const safeNumber = (value: number): number => {
  if (!Number.isFinite(value) || Number.isNaN(value)) {
    return 0;
  }
  return value;
};

export const safeDivide = (numerator: number, denominator: number): number => {
  const safeDenominator = safeNumber(denominator);
  if (safeDenominator === 0) {
    return 0;
  }
  return safeNumber(safeNumber(numerator) / safeDenominator);
};

export const safeAverage = (values: number[]): number => {
  if (!Array.isArray(values) || values.length === 0) {
    return 0;
  }
  const cleaned = values.map((value) => safeNumber(value));
  const sum = cleaned.reduce((accumulator, value) => accumulator + value, 0);
  return safeDivide(sum, cleaned.length);
};

export const calculatePerformanceScore = (data: WorkoutSummaryData): PerformanceScoreResult => {
  const averageVolume = safeAverage(data.last4Volumes);
  const volumeScore = safeDivide(data.totalVolume, averageVolume);
  const density = safeDivide(data.totalVolume, data.durationMinutes);
  const setsPerMinute = safeDivide(data.totalSets, data.durationMinutes);
  const prBonus = Math.max(0, data.prs.length) * SCORE_PR_BONUS_PER_PR;

  const volumeComponent = volumeScore * SCORE_VOLUME_WEIGHT;
  const densityComponent = Math.min(safeDivide(density, SCORE_DENSITY_REFERENCE), SCORE_DENSITY_CAP) * SCORE_DENSITY_WEIGHT;
  const intensityComponent = Math.min(safeDivide(setsPerMinute, SCORE_INTENSITY_REFERENCE), SCORE_INTENSITY_CAP) * SCORE_INTENSITY_WEIGHT;

  return {
    score: safeNumber(Math.max(0, Number((volumeComponent + densityComponent + intensityComponent + prBonus).toFixed(1)))),
    volumeScore: safeNumber(volumeScore),
    density: safeNumber(density),
    setsPerMinute: safeNumber(setsPerMinute),
    prBonus: safeNumber(prBonus),
  };
};

export const calculateDensity = (data: WorkoutSummaryData): DensityResult => {
  return {
    density: safeNumber(safeDivide(data.totalVolume, data.durationMinutes)),
    setsPerHour: safeNumber(safeDivide(data.totalSets * 60, data.durationMinutes)),
  };
};

export const calculatePRPercentage = (data: WorkoutSummaryData): PRPercentageResult[] => {
  if (!Array.isArray(data.prs) || data.prs.length === 0) {
    return [];
  }

  return data.prs.map((pr) => {
    const increase = safeNumber(pr.newWeight - pr.oldWeight);
    const percentage = pr.oldWeight > 0
      ? safeNumber((increase / pr.oldWeight) * 100)
      : pr.newWeight > 0
        ? 100
        : 0;

    return {
      exerciseName: pr.exerciseName,
      oldWeight: safeNumber(pr.oldWeight),
      newWeight: safeNumber(pr.newWeight),
      percentage: safeNumber(percentage),
    };
  });
};

export const calculateVolumeTrend = (data: WorkoutSummaryData): VolumeTrendResult => {
  const average = safeAverage(data.last4Volumes);
  const differencePercent = average > 0
    ? safeNumber(((data.totalVolume - average) / average) * 100)
    : 0;

  const direction: VolumeTrendResult['direction'] = differencePercent > 0
    ? 'up'
    : differencePercent < 0
      ? 'down'
      : 'flat';

  return {
    average: safeNumber(average),
    differencePercent: safeNumber(differencePercent),
    direction,
  };
};

export const calculateVolumeComparison = (totalVolume: number): ComparisonResult => {
  const normalizedVolume = safeNumber(totalVolume);
  const closest = COMPARISON_WEIGHTS.reduce((best, current) => {
    const bestDistance = Math.abs(best.weight - normalizedVolume);
    const currentDistance = Math.abs(current.weight - normalizedVolume);
    return currentDistance < bestDistance ? current : best;
  });

  return {
    label: closest.label,
    referenceWeight: closest.weight,
    ratio: safeNumber(safeDivide(normalizedVolume, closest.weight)),
  };
};

export interface BodyImpactRow {
  muscle: MuscleGroup;
  label: string;
  volume: number;
  normalized: number;
  opacity: number;
  color: string;
}

export const calculateBodyImpactRows = (data: WorkoutSummaryData): BodyImpactRow[] => {
  const map = calculateMuscleVolumeMap(data);
  const ordered = (Object.keys(map) as MuscleGroup[])
    .map((muscle) => ({ muscle, volume: map[muscle] }))
    .sort((left, right) => right.volume - left.volume);

  const maxVolume = ordered.length > 0 ? ordered[0].volume : 0;
  const topTwo = new Set(ordered.slice(0, 2).map((entry) => entry.muscle));

  return ordered.map((entry) => {
    const opacity = topTwo.has(entry.muscle) ? 1 : 0.3;
    return {
      muscle: entry.muscle,
      label: muscleLabels[entry.muscle],
      volume: entry.volume,
      normalized: safeDivide(entry.volume, maxVolume),
      opacity,
      color: muscleColors[entry.muscle],
    };
  });
};

export const calculatePerformanceBand = (score: number): { label: string; color: string } => {
  if (score > 90) {
    return { label: 'ELITE', color: performanceBandColors.elite };
  }
  if (score >= 70) {
    return { label: 'STRONG', color: performanceBandColors.strong };
  }
  if (score >= 50) {
    return { label: 'BUILDING', color: performanceBandColors.building };
  }
  return { label: 'RECOVERY', color: performanceBandColors.recovery };
};

export const calculateMuscleVolumeMap = (data: WorkoutSummaryData): Record<MuscleGroup, number> => {
  const base: Record<MuscleGroup, number> = {
    chest: 0,
    back: 0,
    biceps: 0,
    triceps: 0,
    shoulders: 0,
    legs: 0,
    glutes: 0,
    calves: 0,
    core: 0,
  };

  data.muscleLoads.forEach((entry) => {
    base[entry.muscle] = safeNumber(entry.volume);
  });

  return base;
};
