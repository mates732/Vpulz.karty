export type MuscleGroup = {
  name: string;
  intensity: number; // relative weight, not necessarily normalized
};

export type WorkoutState = {
  totalVolume: number; // kg
  topLiftWeight: number; // kg
  muscleGroups: MuscleGroup[];
};

export const DEFAULT_WORKOUT_STATE: WorkoutState = {
  totalVolume: 8000,
  topLiftWeight: 160,
  muscleGroups: [
    { name: 'Chest', intensity: 1 },
    { name: 'Back', intensity: 0.8 },
    { name: 'Legs', intensity: 1.2 },
    { name: 'Arms', intensity: 0.5 },
    { name: 'Shoulders', intensity: 0.4 },
  ],
};

export function distributeVolume(state: WorkoutState) {
  const sum = state.muscleGroups.reduce((s, g) => s + Math.max(0, g.intensity), 0) || 1;
  return state.muscleGroups.map(g => ({
    name: g.name,
    volumeKg: Math.round((state.totalVolume * Math.max(0, g.intensity)) / sum),
  }));
}

export function beastLabel(topLiftWeight: number) {
  if (topLiftWeight >= 200) return 'The Beast';
  if (topLiftWeight >= 140) return 'Beast Rising';
  if (topLiftWeight >= 100) return 'Challenger';
  return 'Starter';
}
