/**
 * Smart Comparison Tier System
 * Luxury Athlete × Data-Driven Lab
 * Engineered, measured, automatic
 */

type ComparisonTier = {
  object: string;
  illustration: 'motorcycle' | 'car' | 'piano' | 'gorilla' | 'rhino' | 'elephant' | 'barbell';
};

function getSmartComparison(volume: number): ComparisonTier {
  if (volume < 1000) {
    return { object: 'a motorcycle', illustration: 'motorcycle' };
  } else if (volume < 2000) {
    return { object: 'a grand piano', illustration: 'piano' };
  } else if (volume < 3000) {
    return { object: 'a small car', illustration: 'car' };
  } else if (volume < 5000) {
    return { object: 'a gorilla', illustration: 'gorilla' };
  } else if (volume < 7000) {
    return { object: 'a rhinoceros', illustration: 'rhino' };
  } else {
    return { object: 'an elephant', illustration: 'elephant' };
  }
}

// Maps session/workout data to the required placeholders for all cards
export function mapSessionToCardData(session: any) {
  // Fallbacks for demo
  const topExercise = session.exercises?.reduce(
    (a: any, b: any) => (a.stats.volume > b.stats.volume ? a : b), 
    session.exercises[0]
  ) || {};
  const topReps = Array.isArray(topExercise?.sets)
    ? Math.max(0, ...topExercise.sets.map((set: any) => Number(set.reps) || 0))
    : 0;
  
  const comparison = getSmartComparison(session.totalVolume);
  
  return {
    WORKOUT_NAME: 'Full Body Workout',
    WORKOUT_DATE: session.dateLabel,
    DURATION: formatDuration(session.durationSec),
    TOTAL_VOLUME: Math.round(session.totalVolume),
    TOTAL_SETS: session.totalSets,
    TOTAL_EXERCISES: session.exercises?.length || 0,
    CALORIES: estimateCalories(session.totalVolume, session.durationSec),
    TOP_EXERCISE: topExercise?.name || '',
    TOP_WEIGHT: topExercise?.stats?.maxWeight || 0,
    TOP_REPS: topReps,
    PRIMARY_MUSCLE: derivePrimaryMuscle(topExercise?.name || ''),
    PR_STATUS: topExercise?.pr?.improved ? 'PR' : '—',
    PROGRESS_PERCENT: session.prevVolume 
      ? Math.round(((session.totalVolume - session.prevVolume) / Math.max(session.prevVolume, 1)) * 100) 
      : 0,
    FUN_COMPARISON: comparison.object,
    COMPARISON_ILLUSTRATION: comparison.illustration,
    INTENSITY_SCORE: Math.min(10, Math.round(session.intensity / 100)),
    LAST_VOLUME: session.prevVolume || session.totalVolume * 0.85,
    LAST_DURATION: formatDuration(session.durationSec * 0.9),
    VOLUME_CHART_DATA: session.volumeChartData || [],
    AVG_WEIGHT: Math.round(session.avgWeight || 0),
  };
}

function formatDuration(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}m ${s}s`;
}

function estimateCalories(volume: number, durationSec: number): number {
  // Rough estimate: ~5 calories per kg lifted + time factor
  const volumeCals = volume * 0.005;
  const timeCals = (durationSec / 60) * 5;
  return Math.round(volumeCals + timeCals);
}

function derivePrimaryMuscle(exerciseName: string): string {
  const name = exerciseName.toLowerCase();
  if (name.includes('squat') || name.includes('leg')) return 'Legs';
  if (name.includes('bench') || name.includes('chest')) return 'Chest';
  if (name.includes('deadlift') || name.includes('back')) return 'Back';
  if (name.includes('shoulder') || name.includes('press')) return 'Shoulders';
  if (name.includes('curl') || name.includes('arm')) return 'Arms';
  return 'Full Body';
}
