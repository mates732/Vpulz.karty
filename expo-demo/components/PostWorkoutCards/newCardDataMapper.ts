/**
 * NEW DATA MAPPER: Session → PostWorkoutData[]
 * Maps session result to array of modular PostWorkout cards
 */

import type { PostWorkoutData } from '../postWorkout/types';

/**
 * Converts session data into an array of modular PostWorkout card data.
 * Each card type is determined by the available data in the session.
 */
export function mapSessionToPostWorkoutCards(session: any): PostWorkoutData[] {
  const cards: PostWorkoutData[] = [];
  
  const baseData = {
    workoutName: 'Full Body Workout',
    date: session.dateLabel || new Date().toISOString().split('T')[0],
    duration: Math.floor(session.durationSec / 60), // Convert to minutes
    totalVolume: Math.round(session.totalVolume || 0),
    totalSets: session.totalSets || 0,
    avgWeight: Math.round(session.avgWeight || 0),
    intensity: Math.min(300, Math.round(session.intensity || 0)),
    volumeGain: session.prevVolume 
      ? Math.round(session.totalVolume - session.prevVolume)
      : 0,
  };

  // Card 1: Volume Comparison (Always include)
  cards.push({
    type: 'volume-comparison',
    ...baseData,
    comparisonLabel: getVolumeComparison(session.totalVolume),
  });

  // Card 2: Performance Score (if we have intensity data)
  if (session.intensity !== undefined) {
    cards.push({
      type: 'performance-score',
      ...baseData,
      performanceScore: Math.min(100, session.intensity),
    });
  }

  // Card 3: PR Card (if there's a PR in any exercise)
  const prExercise = findPRExercise(session.exercises);
  if (prExercise) {
    cards.push({
      type: 'pr',
      ...baseData,
      prExercise: prExercise.name,
      prWeight: prExercise.stats.maxWeight,
      prReps: Math.max(...prExercise.sets.map((s: any) => s.reps)),
    });
  }

  // Card 4: Body Meter (muscle distribution - calculated from exercises)
  const muscleDistribution = calculateMuscleDistribution(session.exercises);
  if (muscleDistribution) {
    cards.push({
      type: 'body-meter',
      ...baseData,
      muscleDistribution,
    });
  }

  // Card 5: Intensity Stats (Always include)
  cards.push({
    type: 'intensity-stats',
    ...baseData,
  });

  // Card 6: Session Summary (Always include as final card)
  cards.push({
    type: 'session-summary',
    ...baseData,
  });

  console.log('[NEW CARD MAPPER] Generated', cards.length, 'modular cards');
  return cards;
}

/**
 * Get fun comparison for volume
 */
function getVolumeComparison(volume: number): string {
  if (volume < 1000) return 'motorcycle';
  if (volume < 2000) return 'grand piano';
  if (volume < 3000) return 'small car';
  if (volume < 5000) return 'gorilla';
  if (volume < 7000) return 'rhinoceros';
  return 'elephant';
}

/**
 * Find exercise with PR
 */
function findPRExercise(exercises: any[]): any | null {
  if (!exercises || !Array.isArray(exercises)) return null;
  return exercises.find((ex) => ex.pr?.improved) || null;
}

/**
 * Calculate muscle distribution from exercises
 */
function calculateMuscleDistribution(exercises: any[]): { chest: number; back: number; legs: number } | null {
  if (!exercises || !Array.isArray(exercises) || exercises.length === 0) {
    return null;
  }

  const muscleGroups = { chest: 0, back: 0, legs: 0 };
  let totalVolume = 0;

  exercises.forEach((exercise) => {
    const volume = exercise.stats?.volume || 0;
    totalVolume += volume;

    const name = (exercise.name || '').toLowerCase();
    if (name.includes('bench') || name.includes('chest') || name.includes('fly')) {
      muscleGroups.chest += volume;
    } else if (name.includes('squat') || name.includes('leg') || name.includes('lunge')) {
      muscleGroups.legs += volume;
    } else if (
      name.includes('row') ||
      name.includes('pull') ||
      name.includes('deadlift') ||
      name.includes('back')
    ) {
      muscleGroups.back += volume;
    } else {
      // Distribute evenly for unknown exercises
      muscleGroups.chest += volume / 3;
      muscleGroups.back += volume / 3;
      muscleGroups.legs += volume / 3;
    }
  });

  if (totalVolume === 0) return null;

  // Convert to percentages
  return {
    chest: Math.round((muscleGroups.chest / totalVolume) * 100),
    back: Math.round((muscleGroups.back / totalVolume) * 100),
    legs: Math.round((muscleGroups.legs / totalVolume) * 100),
  };
}

// LEGACY MAPPER (Keep for backward compatibility, but unused)
export { mapSessionToCardData } from './cardDataMapper';
