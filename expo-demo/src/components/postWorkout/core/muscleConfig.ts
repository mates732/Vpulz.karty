import type { MuscleGroup } from './types';

export const muscleColors: Record<MuscleGroup, string> = {
  chest: '#3B82F6',
  back: '#06B6D4',
  biceps: '#8B5CF6',
  triceps: '#6366F1',
  shoulders: '#0EA5E9',
  legs: '#22C55E',
  glutes: '#10B981',
  calves: '#84CC16',
  core: '#F59E0B',
};

export const muscleLabels: Record<MuscleGroup, string> = {
  chest: 'Chest',
  back: 'Back',
  biceps: 'Biceps',
  triceps: 'Triceps',
  shoulders: 'Shoulders',
  legs: 'Legs',
  glutes: 'Glutes',
  calves: 'Calves',
  core: 'Core',
};

export const comparisonWeights = {
  'African Elephant': 6000,
  Car: 1500,
  Motorcycle: 200,
  'Pickup Truck': 2500,
} as const;

export const performanceBandColors = {
  elite: '#39FF88',
  strong: '#22D3EE',
  building: '#FB923C',
  recovery: '#EF4444',
} as const;

export const trendColors = {
  up: '#39FF88',
  down: '#EF4444',
  flat: '#9CA3AF',
} as const;
