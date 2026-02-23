export type VolumeSlice = {
  name: string;
  volumeKg: number;
};

export type WorkoutSummary = {
  dateISO: string; // ISO 8601 date string for the session end
  durationMinutes: number;
  totalVolumeKg: number;
  prsCount: number;
  intensityScore: number; // 0-100 scale
  volumeByExercise: VolumeSlice[];
};
