import type { WorkoutSummaryData } from '../core/types';

export const prCardData: WorkoutSummaryData = {
  workoutName: 'Upper PR Attack',
  date: '2026-03-03',
  durationMinutes: 64,
  totalVolume: 12140,
  totalSets: 26,
  exercisesCount: 8,
  muscleLoads: [
    { muscle: 'chest', volume: 3420 },
    { muscle: 'triceps', volume: 2360 },
    { muscle: 'shoulders', volume: 1880 },
    { muscle: 'back', volume: 1240 },
    { muscle: 'biceps', volume: 850 },
    { muscle: 'core', volume: 530 },
    { muscle: 'legs', volume: 1040 },
    { muscle: 'glutes', volume: 520 },
    { muscle: 'calves', volume: 300 },
  ],
  prs: [
    {
      exerciseName: 'Incline Dumbbell Press',
      oldWeight: 36,
      newWeight: 40,
    },
    {
      exerciseName: 'Weighted Dips',
      oldWeight: 35,
      newWeight: 42.5,
    },
    {
      exerciseName: 'Lateral Raise',
      oldWeight: 14,
      newWeight: 16,
    },
  ],
  last4Volumes: [11020, 11250, 11590, 11880],

  totalReps: 154,
  topSetExercise: 'Weighted Dips',
  topSetWeight: 42.5,
  muscleGroup: 'Upper',
  workoutType: 'Strength',
  caloriesEstimated: 520,
  streakDays: 11,
  avgRestTime: 100,
  intensityScore: 8.5,
  exerciseList: [
    { name: 'Incline DB Press', topWeight: 40, unit: 'kg' },
    { name: 'Weighted Dips', topWeight: 42.5, unit: 'BW+kg' },
    { name: 'Lateral Raise', topWeight: 16, unit: 'kg' },
    { name: 'Cable Fly', topWeight: 18, unit: 'kg' },
    { name: 'Tricep Extension', topWeight: 28, unit: 'kg' },
    { name: 'Reverse Fly', topWeight: 12, unit: 'kg' },
    { name: 'Overhead Press', topWeight: 60, unit: 'kg' },
    { name: 'Skull Crusher', topWeight: 30, unit: 'kg' },
  ],
};
