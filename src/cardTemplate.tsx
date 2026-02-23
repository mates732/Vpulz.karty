import React from 'react';
import { WorkoutSummary } from './types/workout';

export function CardSVG({ workout }: { workout: WorkoutSummary }) {
  return (
    <div style={{
      width: 600,
      height: 400,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#05060D',
      color: '#E9EEFF',
      fontFamily: 'sans-serif',
      borderRadius: 24,
      border: '4px solid #6AF3FF',
      padding: 32,
    }}>
      <h1>Workout Card</h1>
      <div>Date: {workout.dateISO.slice(0, 10)}</div>
      <div>Duration: {workout.durationMinutes} min</div>
      <div>Volume: {workout.totalVolumeKg} kg</div>
      <div>PRs: {workout.prsCount}</div>
      <div>Intensity: {workout.intensityScore}</div>
    </div>
  );
}
