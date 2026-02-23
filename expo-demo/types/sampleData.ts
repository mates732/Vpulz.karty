type VolumeSlice = { name: string; volumeKg: number };

function createLcg(seed = 42) {
  let state = seed % 2147483647;
  if (state <= 0) state += 2147483646;
  return () => {
    state = (state * 48271) % 2147483647;
    return (state - 1) / 2147483646;
  };
}

const EXERCISES = ['Bench Press', 'Incline DB Press', 'Overhead Press', 'Dips', 'Lateral Raise', 'Push Ups'];

export function createSampleWorkout(seed = Date.now()) {
  const rand = createLcg(seed as number);
  const dateISO = new Date().toISOString();
  const durationMinutes = 50 + Math.round(rand() * 30);
  const prsCount = Math.round(rand() * 3);
  const intensityScore = Math.min(100, 70 + Math.round(rand() * 25));
  const slices = EXERCISES.slice(0, 5).map(name => ({ name, volumeKg: 1000 + Math.round(rand() * 3000) } as VolumeSlice));
  const totalVolumeKg = slices.reduce((s, x) => s + x.volumeKg, 0);
  return { dateISO, durationMinutes, totalVolumeKg, prsCount, intensityScore, volumeByExercise: slices };
}

export default createSampleWorkout;
