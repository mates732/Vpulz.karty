import React from 'react';
import satori from 'satori';

export async function renderSatoriCard(insights: any) {
  // You can expand this to use the full Vpulz design system and SVGs
  return await satori(
    <div style={{
      width: 600,
      height: 400,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#020617',
      color: '#E9EEFF',
      fontFamily: 'sans-serif',
      borderRadius: 24,
      border: '4px solid #3B82F6',
      padding: 32,
    }}>
      <h1 style={{ color: '#3B82F6', fontWeight: 800, fontSize: 48 }}>Vpulz Workout</h1>
      <div>Total Volume: {insights.total_volume_kg} kg</div>
      <div>Benchmark: {insights.benchmark_match?.label}</div>
      <div>Math: {insights.benchmark_match ? `V_total ≈ ${insights.benchmark_match.weight_kg}` : ''}</div>
      {/* Add SVG, radar, stats, etc. here */}
    </div>,
    {
      width: 600,
      height: 400,
      fonts: [],
    }
  );
}
