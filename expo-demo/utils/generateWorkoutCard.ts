// Pure function module for generating workout card data/visuals logic
export type WorkoutMetrics = {
  strength: number;
  endurance: number;
  technique: number;
  power: number;
  mobility: number;
  consistency: number;
};

export type MuscleDistribution = Record<string, number>;

export function generateCardSummary(metrics: WorkoutMetrics) {
  // lightweight, deterministic logic used by the Expo UI
  const total = Object.values(metrics).reduce((s, v) => s + v, 0) / 6;
  const top = Object.entries(metrics).sort((a, b) => b[1] - a[1])[0];
  return {
    average: Math.round(total),
    topMetric: { name: top[0], value: top[1] }
  };
}

export function shouldHighlightMuscle(distribution: MuscleDistribution, key: string, threshold = 0.2) {
  return (distribution[key] ?? 0) >= threshold;
}
