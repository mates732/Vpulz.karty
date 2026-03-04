/**
 * 🧪 SAMPLE DATA: For testing PostWorkout cards
 * 
 * Provides realistic mock data for all card types
 */

import type { PostWorkoutData } from '../../src/components/postWorkout';
import { generateFirstCardSet } from '../../src/cardGenerator';

const placeholderCardPhoto = require('../assets/unnamed.jpg');

export const sampleVolumeComparisonData: PostWorkoutData = {
  type: 'volume-comparison',
  workoutName: 'Push Day A',
  date: '2026-02-28',
  duration: 75,
  totalVolume: 12500,
  totalSets: 24,
  avgWeight: 85.5,
  comparisonLabel: 'small car',
  cardBackgroundImage: placeholderCardPhoto,
};

export const sampleBodyMeterData: PostWorkoutData = {
  type: 'body-meter',
  workoutName: 'Full Body',
  date: '2026-02-28',
  duration: 90,
  totalVolume: 15000,
  totalSets: 28,
  avgWeight: 92.3,
  muscleDistribution: {
    chest: 35,
    back: 40,
    legs: 25,
  },
  cardBackgroundImage: placeholderCardPhoto,
};

export const samplePRData: PostWorkoutData = {
  type: 'pr',
  workoutName: 'Strength Focus',
  date: '2026-02-28',
  duration: 60,
  totalVolume: 8500,
  totalSets: 15,
  avgWeight: 120.0,
  prExercise: 'Barbell Bench Press',
  prWeight: 140,
  prReps: 5,
  cardBackgroundImage: placeholderCardPhoto,
};

export const samplePerformanceScoreData: PostWorkoutData = {
  type: 'performance-score',
  workoutName: 'HIIT Session',
  date: '2026-02-28',
  duration: 45,
  totalVolume: 6000,
  totalSets: 20,
  avgWeight: 45.0,
  performanceScore: 87,
  cardBackgroundImage: placeholderCardPhoto,
};

export const sampleSessionSummaryData: PostWorkoutData = {
  type: 'session-summary',
  workoutName: 'Leg Day A',
  date: '2026-02-28',
  duration: 75,
  totalVolume: 12450,
  totalSets: 18,
  avgWeight: 83.1,
  sessionLabel: 'VPULZ SESSION',
  topSetExercise: 'Squat',
  topSetWeightKg: 150,
  topSetReps: 4,
  highlightedMuscle: 'Quadriceps',
  highlightedMuscleIntensity: 0.86,
  cardBackgroundImage: placeholderCardPhoto,
};

function mapGeneratedFirstSetToCards(): PostWorkoutData[] {
  const generated = generateFirstCardSet();
  const overview = generated.cards.find((card) => card.position === 1);

  if (!overview || overview.payload.kind !== 'overview') {
    return [
      sampleSessionSummaryData,
      sampleBodyMeterData,
      samplePRData,
      samplePerformanceScoreData,
      sampleVolumeComparisonData,
      sampleSessionSummaryData,
    ];
  }

  const topSet = overview.payload.topSet;
  const focusMuscle = overview.payload.highlightedBody.primaryMuscle ?? 'Primary Muscle';
  const intensity = overview.payload.highlightedBody.primaryRegion ? 0.86 : 0.5;

  const summaryCardFromGenerator: PostWorkoutData = {
    type: 'session-summary',
    workoutName: overview.payload.workoutName,
    date: new Date(generated.generatedAtISO).toISOString().slice(0, 10),
    duration: overview.payload.durationMinutes,
    totalVolume: overview.payload.totalVolumeKg,
    totalSets: overview.payload.totalSets,
    avgWeight: Math.round(overview.payload.totalVolumeKg / Math.max(overview.payload.totalSets, 1)),
    sessionLabel: overview.payload.sessionLabel,
    topSetExercise: topSet?.exerciseName,
    topSetWeightKg: topSet?.weightKg,
    topSetReps: topSet?.reps,
    highlightedMuscle: focusMuscle,
    highlightedMuscleIntensity: intensity,
    cardBackgroundImage: placeholderCardPhoto,
  };

  return [
    summaryCardFromGenerator,
    sampleBodyMeterData,
    samplePRData,
    samplePerformanceScoreData,
    sampleVolumeComparisonData,
    summaryCardFromGenerator,
  ];
}

export const allSampleCards: PostWorkoutData[] = mapGeneratedFirstSetToCards();
