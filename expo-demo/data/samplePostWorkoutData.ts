/**
 * 🧪 SAMPLE DATA: For testing PostWorkout cards
 * 
 * Provides realistic mock data for all card types
 */

import type { PostWorkoutData } from '../../src/components/postWorkout';

export const sampleVolumeComparisonData: PostWorkoutData = {
  type: 'volume-comparison',
  workoutName: 'Push Day A',
  date: '2026-02-28',
  duration: 75,
  totalVolume: 12500,
  totalSets: 24,
  avgWeight: 85.5,
  comparisonLabel: 'small car',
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
};

export const sampleSessionSummaryData: PostWorkoutData = {
  type: 'session-summary',
  workoutName: 'Evening Workout',
  date: '2026-02-28',
  duration: 65,
  totalVolume: 11200,
  totalSets: 22,
  avgWeight: 78.5,
};

export const allSampleCards: PostWorkoutData[] = [
  sampleVolumeComparisonData,
  sampleBodyMeterData,
  samplePRData,
  samplePerformanceScoreData,
  sampleSessionSummaryData,
];
