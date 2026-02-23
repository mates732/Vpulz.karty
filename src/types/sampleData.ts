import { WorkoutSummary } from './workout';

type Lcg = () => number;

function createLcg(seed = 42): Lcg {
  let state = seed % 2147483647;
  if (state <= 0) state += 2147483646;
  return () => {
    state = (state * 48271) % 2147483647;
    return (state - 1) / 2147483646;
  };
}

const EXERCISES = [
  'Bench Press',
  'Incline DB Press',
  'Overhead Press',
  'Dips',
  'Cable Fly',
  'Lateral Raise',
  'Push Ups',
  'Tricep Pushdown',
  'Close-Grip Bench',
  'Machine Chest Press',
];

export function createSampleWorkout(seed = Date.now()): WorkoutSummary {
  const rand = createLcg(seed);
  const dateISO = new Date().toISOString();
  const durationMinutes = 60 + Math.round(rand() * 45);
  const prsCount = Math.round(rand() * 4);
  const intensityScore = Math.min(100, 72 + Math.round(rand() * 22));

  const slices = EXERCISES.slice(0, 6 + Math.round(rand() * 3)).map(name => ({
    name,
    volumeKg: 1800 + Math.round(rand() * 3200),
  }));

  const totalVolumeKg = slices.reduce((sum, s) => sum + s.volumeKg, 0);

  return {
    dateISO,
    durationMinutes,
    totalVolumeKg,
    prsCount,
    intensityScore,
    volumeByExercise: slices,
  };
}
