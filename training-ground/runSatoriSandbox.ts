import fs from 'fs';
import path from 'path';
import { Resvg } from '@resvg/resvg-js';
import React from 'react';
import satori from 'satori';
import { renderSatoriCard } from '../src/VpulzCard';
import { createSampleWorkout } from '../src/types/sampleData';

async function main() {
  // Smoke test to ensure Satori + font works
  const testFontPath = 'C:/Windows/Fonts/Arial.ttf';
  if (fs.existsSync(testFontPath)) {
    const fontData = fs.readFileSync(testFontPath);
    await satori(
      React.createElement('div', { style: { display: 'flex' } },
        React.createElement('div', null, 'hello'),
        React.createElement('div', null, 'world'),
      ),
      { width: 200, height: 100, fonts: [{ name: 'Arial', data: fontData }] },
    );
  }

  const workout = createSampleWorkout();

  const insights = {
    ...workout,
    total_volume_kg: workout.totalVolumeKg,
    muscle_intensity_map: { chest: 1, back: 0.65, legs: 0.4, arms: 0.35, shoulders: 0.25, core: 0.2 },
    benchmark_match: { label: 'Sandbox Bench Bro', weight_kg: Math.round(workout.totalVolumeKg * 0.92), rarity_tier: 'silver' },
  };

  const svg = await renderSatoriCard(insights);

  const outDir = path.join(__dirname, 'out');
  fs.mkdirSync(outDir, { recursive: true });

  const svgPath = path.join(outDir, 'satori-card.svg');
  fs.writeFileSync(svgPath, svg, 'utf8');

  // Also emit a PNG for quick preview using resvg
  const pngPath = path.join(outDir, 'satori-card.png');
  const resvg = new Resvg(svg, { fitTo: { mode: 'width', value: 1080 } });
  fs.writeFileSync(pngPath, resvg.render().asPng());

  console.log('Wrote SVG to', svgPath);
  console.log('Wrote PNG to', pngPath);
}

main().catch(err => {
  console.error('Sandbox failed:', err);
  process.exit(1);
});
