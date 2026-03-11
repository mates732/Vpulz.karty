import type { WorkoutSummaryData } from '../core/types';

export const performanceCardData: WorkoutSummaryData = {
  workoutName: 'Push Strength Session',
  date: '2026-03-02',
  durationMinutes: 68,
  totalVolume: 12480,
  totalSets: 27,
  exercisesCount: 8,
  muscleLoads: [
    { muscle: 'chest', volume: 3560 },
    { muscle: 'triceps', volume: 2410 },
    { muscle: 'shoulders', volume: 2280 },
    { muscle: 'core', volume: 640 },
    { muscle: 'back', volume: 920 },
    { muscle: 'biceps', volume: 540 },
    { muscle: 'legs', volume: 1100 },
    { muscle: 'glutes', volume: 700 },
    { muscle: 'calves', volume: 330 },
  ],
  prs: [
    {
      exerciseName: 'Barbell Bench Press',
      oldWeight: 95,
      newWeight: 100,
    },
    {
      exerciseName: 'Overhead Press',
      oldWeight: 62.5,
      newWeight: 65,
    },
  ],
  last4Volumes: [10100, 10750, 11620, 11280],

  totalReps: 162,
  topSetExercise: 'Barbell Bench Press',
  topSetWeight: 100,
  muscleGroup: 'Push',
  workoutType: 'Strength',
  caloriesEstimated: 580,
  streakDays: 8,
  avgRestTime: 105,
  intensityScore: 7.6,
  exerciseList: [
    { name: 'Barbell Bench Press', topWeight: 100, unit: 'kg' },
    { name: 'Overhead Press', topWeight: 65, unit: 'kg' },
    { name: 'Incline DB Press', topWeight: 38, unit: 'kg' },
    { name: 'Cable Fly', topWeight: 15, unit: 'kg' },
    { name: 'Tricep Pushdown', topWeight: 32, unit: 'kg' },
    { name: 'Lateral Raise', topWeight: 14, unit: 'kg' },
    { name: 'Face Pull', topWeight: 20, unit: 'kg' },
    { name: 'Plank Hold', topWeight: 0, unit: 'BW' },
  ],
};
