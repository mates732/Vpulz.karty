import React from 'react';
import satori from 'satori';
import fs from 'fs';
import path from 'path';

type FontInput = { name: string; data: ArrayBuffer | Uint8Array; style?: string; weight?: string | number };
type FontOptions = { name: string; data: ArrayBuffer | Uint8Array; style?: string; weight?: string };

function assertDivDisplay(node: any, path: string[] = []) {
  if (!node || typeof node !== 'object') return;
  const childrenArray = React.Children.toArray((node as any).props?.children ?? []);

  if ((node as any).type === 'div' && childrenArray.length > 1) {
    const display = (node as any).props?.style?.display;
    if (!display || (display !== 'flex' && display !== 'contents' && display !== 'none' && display !== 'inline-flex')) {
      const where = [...path, 'div'].join(' > ') || 'div';
      throw new Error(`Div at ${where} has ${childrenArray.length} children but no display set to flex/contents/none.`);
    }
  }

  for (const child of childrenArray) {
    assertDivDisplay(child, [...path, (node as any).type ?? 'div']);
  }
}

function enforceDivDisplay(node: any): any {
  if (!node || typeof node !== 'object' || !(node as any).props) return node;

  const props = (node as any).props ?? {};
  const childrenArray = React.Children.toArray(props.children ?? []);
  const normalizedChildren = childrenArray.map(child => enforceDivDisplay(child));

  if ((node as any).type === 'div' && normalizedChildren.length > 1) {
    const style = { ...(props.style || {}) } as any;
    if (!style.display) {
      style.display = 'flex';
      if (!style.flexDirection) style.flexDirection = 'column';
    }
    return React.createElement((node as any).type, { ...props, style }, ...normalizedChildren);
  }

  return React.createElement((node as any).type, { ...props }, ...normalizedChildren);
}

function logDivs(node: any, path: string[] = []) {
  if (!node || typeof node !== 'object') return;
  const props = (node as any).props ?? {};
  const childrenArray = React.Children.toArray(props.children ?? []);
  if ((node as any).type === 'div' && childrenArray.length > 1) {
    const display = props.style?.display;
    console.log('DIV', [...path, 'div'].join(' > '), 'children', childrenArray.length, 'display', display);
  }
  for (const child of childrenArray) {
    logDivs(child, [...path, (node as any).type ?? 'div']);
  }
}

function loadDefaultFont(): FontInput {
  // Prefer local system fonts to avoid network fetches
  const candidates = [
    'C:/Windows/Fonts/SegoeUI.ttf',
    'C:/Windows/Fonts/Arial.ttf',
    '/System/Library/Fonts/SFNSDisplay.ttf',
    '/System/Library/Fonts/SFNSText.ttf',
    '/Library/Fonts/Arial.ttf',
  ];

  for (const candidate of candidates) {
    try {
      if (fs.existsSync(candidate)) {
        const data = fs.readFileSync(candidate);
        return { name: path.basename(candidate, path.extname(candidate)), data };
      }
    } catch (err) {
      // Ignore and try next candidate
    }
  }

  throw new Error('No fonts found. Please install a system font like Arial/Segoe UI or provide fonts via renderSatoriCard options.');
}

export async function renderSatoriCard(insights: any, options?: { fonts?: FontInput[] }) {
  const fallbackFont = loadDefaultFont();
  const inputFonts = (options?.fonts && options.fonts.length > 0 ? options.fonts : [fallbackFont]);
  const fonts: FontOptions[] = inputFonts.map(f => ({
    ...f,
    weight: typeof f.weight === 'number' ? String(f.weight) : f.weight,
  }));

  const totalVolume = (insights && (insights.total_volume_kg ?? insights.totalVolumeKg)) || 0;
  const date = insights && insights.dateISO ? new Date(insights.dateISO).toLocaleDateString() : new Date().toLocaleDateString();

  const rootStyle = {
    width: 1080,
    height: 1920,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'flex-start',
    background: '#05060D',
    color: '#E9EEFF',
    fontFamily: 'Inter, Roboto, sans-serif',
    padding: 72,
  } as any;

  const header = React.createElement('section', { style: { width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
    React.createElement('div', { style: { fontWeight: 900, fontSize: 28, letterSpacing: 4 } }, 'VPULZ'),
    React.createElement('div', { style: { color: '#A5B4D6', fontSize: 22 } }, date),
  );

  const hero = React.createElement('section', { style: { marginTop: 48, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' } },
    React.createElement('div', { style: { color: '#A5B4D6', fontSize: 22, letterSpacing: 2 } }, 'Workout Complete'),
    React.createElement('div', { style: { fontSize: 56, fontWeight: 900, marginTop: 12 } }, `${totalVolume.toLocaleString()} KG`),
    React.createElement('div', { style: { color: '#A5B4D6', fontSize: 20, marginTop: 6 } }, 'TOTAL VOLUME'),
  );

  const svgChart = React.createElement('svg', { width: '100%', height: 200, viewBox: '0 0 100 30', preserveAspectRatio: 'none' },
    React.createElement('defs', null,
      React.createElement('linearGradient', { id: 'g1', x1: '0', x2: '1' },
        React.createElement('stop', { offset: '0%', stopColor: '#6AF3FF', stopOpacity: 0.45 }),
        React.createElement('stop', { offset: '100%', stopColor: '#42B6FF', stopOpacity: 0.05 }),
      ),
    ),
    React.createElement('rect', { x: 0, y: 0, width: '100%', height: 30, fill: 'transparent' }),
    React.createElement('path', { d: 'M0,20 C20,12 40,8 60,10 C80,12 100,6 120,4', stroke: '#6AF3FF', strokeWidth: 1.2, fill: 'none', strokeOpacity: 0.9 }),
  );

  const momentumPanel = React.createElement('section', { style: { marginTop: 60, width: '100%', background: '#0B0F1D', borderRadius: 18, padding: 28, display: 'flex', flexDirection: 'column' } },
    React.createElement('section', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
      React.createElement('div', { style: { fontWeight: 800, fontSize: 24 } }, 'Volume Momentum'),
      React.createElement('div', { style: { color: '#A5B4D6' } }, 'High-fidelity export'),
    ),
    React.createElement('section', { style: { marginTop: 18, display: 'flex' } }, svgChart),
  );

  const volumeItems = (insights && insights.volumeByExercise) || [];
  const total = totalVolume || 1;
  const bars = React.createElement('section', { style: { display: 'flex', gap: 18, marginTop: 18 } },
    ...volumeItems.slice(0, 6).map((s: any, i: number) => React.createElement('section', { key: i, style: { width: 120, display: 'flex', flexDirection: 'column' } },
      React.createElement('div', { style: { height: 140, background: 'rgba(255,255,255,0.04)', borderRadius: 12, display: 'flex', alignItems: 'flex-end' } },
        React.createElement('div', { style: { height: `${Math.min(100, ((s.volumeKg || 0) / total) * 400)}%`, background: '#6AF3FF', width: '100%', borderTopLeftRadius: 12, borderTopRightRadius: 12 } }),
      ),
      React.createElement('div', { style: { marginTop: 8, color: '#A5B4D6', fontSize: 16 } }, s.name),
      React.createElement('div', { style: { fontWeight: 700, marginTop: 4 } }, `${(s.volumeKg || 0).toLocaleString()} kg`),
    )),
  );

  const volumePanel = React.createElement('section', { style: { width: '65%', background: '#0B0F1D', borderRadius: 18, padding: 22, display: 'flex', flexDirection: 'column' } },
    React.createElement('div', { style: { fontWeight: 800, fontSize: 22 } }, 'Volume by Exercise'),
    bars,
  );

  const sessionPanel = React.createElement('section', { style: { width: '30%', background: '#0B0F1D', borderRadius: 18, padding: 22, display: 'flex', flexDirection: 'column' } },
    React.createElement('div', { style: { fontWeight: 800, fontSize: 22 } }, 'Session'),
    React.createElement('section', { style: { marginTop: 12, color: '#A5B4D6', display: 'flex', gap: 6, alignItems: 'baseline' } }, 'Duration:', React.createElement('span', { style: { fontWeight: 800 } }, `${insights?.durationMinutes ?? '-'} min`)),
    React.createElement('section', { style: { marginTop: 8, color: '#A5B4D6', display: 'flex', gap: 6, alignItems: 'baseline' } }, 'PRs:', React.createElement('span', { style: { fontWeight: 800 } }, `${insights?.prsCount ?? 0}`)),
    React.createElement('section', { style: { marginTop: 8, color: '#A5B4D6', display: 'flex', gap: 6, alignItems: 'baseline' } }, 'Intensity:', React.createElement('span', { style: { fontWeight: 800 } }, `${insights?.intensityScore ?? '-'}%`)),
  );

  const bottom = React.createElement('section', { style: { marginTop: 36, width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' } },
    React.createElement('section', { style: { display: 'flex', flexDirection: 'column' } },
      React.createElement('div', { style: { fontWeight: 900, fontSize: 26 } }, 'Join the Vpulz movement'),
      React.createElement('div', { style: { color: '#A5B4D6', marginTop: 6 } }, 'Built for athletes — crisp share cards every session.'),
    ),
    React.createElement('div', { style: { background: '#6AF3FF', padding: '12px 18px', borderRadius: 14, color: '#04121C', fontWeight: 900 } }, 'SHARE'),
  );

  const layout = React.createElement('section', { style: rootStyle }, header, hero, momentumPanel, React.createElement('section', { style: { marginTop: 28, width: '100%', display: 'flex', justifyContent: 'space-between' } }, volumePanel, sessionPanel), bottom);

  const safeLayout = enforceDivDisplay(layout);
  logDivs(safeLayout);
  assertDivDisplay(safeLayout);
  return await satori(safeLayout, { width: 1080, height: 1920, fonts: fonts as any });
}

export default renderSatoriCard;
