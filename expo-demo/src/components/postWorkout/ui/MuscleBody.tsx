/**
 * MuscleBody.tsx
 * Stylised front-view anatomy silhouette.
 * Pass `highlight` to light up one muscle group in red.
 */
import React from 'react';
import Svg, {
  Circle,
  Ellipse,
  Path,
  Rect,
} from 'react-native-svg';
import type { MuscleGroup } from '../core/types';

interface Props {
  size?: number;
  highlight?: MuscleGroup | null;
}

const DIM = 120;
const BODY_STROKE = '#3A3A4A';
const BODY_FILL   = '#1E1E2E';
const ACTIVE      = '#E63946';
const ACTIVE_GLOW = '#FF6B6B';
const INACTIVE    = '#2A2A3A';

// Which SVG element(s) each muscle maps to (ids used below)
const MUSCLE_IDS: Record<MuscleGroup, string[]> = {
  chest:     ['chest'],
  back:      ['back'],
  shoulders: ['shoulder-l', 'shoulder-r'],
  biceps:    ['arm-l', 'arm-r'],
  triceps:   ['arm-l', 'arm-r'],
  core:      ['abs'],
  legs:      ['leg-l', 'leg-r'],
  glutes:    ['leg-l', 'leg-r'],
  calves:    ['calf-l', 'calf-r'],
};

function fill(id: string, highlight: MuscleGroup | null | undefined) {
  if (!highlight) return INACTIVE;
  return MUSCLE_IDS[highlight]?.includes(id) ? ACTIVE : INACTIVE;
}
function stroke(id: string, highlight: MuscleGroup | null | undefined) {
  if (!highlight) return BODY_STROKE;
  return MUSCLE_IDS[highlight]?.includes(id) ? ACTIVE_GLOW : BODY_STROKE;
}

export function MuscleBody({ size = DIM, highlight }: Props) {
  const s = size / DIM; // scale factor
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${DIM} ${DIM}`}>
      {/* ── Head ─────────────────────────────────────────── */}
      <Circle cx={60} cy={12} r={9} fill={BODY_FILL} stroke={BODY_STROKE} strokeWidth={1.2} />

      {/* ── Neck ─────────────────────────────────────────── */}
      <Rect x={56} y={20} width={8} height={7} rx={2} fill={BODY_FILL} stroke={BODY_STROKE} strokeWidth={1} />

      {/* ── Shoulders ────────────────────────────────────── */}
      <Ellipse id="shoulder-l" cx={37} cy={33} rx={10} ry={8}
        fill={fill('shoulder-l', highlight)} stroke={stroke('shoulder-l', highlight)} strokeWidth={1.2} />
      <Ellipse id="shoulder-r" cx={83} cy={33} rx={10} ry={8}
        fill={fill('shoulder-r', highlight)} stroke={stroke('shoulder-r', highlight)} strokeWidth={1.2} />

      {/* ── Upper arms ───────────────────────────────────── */}
      <Rect id="arm-l" x={28} y={40} width={10} height={22} rx={5}
        fill={fill('arm-l', highlight)} stroke={stroke('arm-l', highlight)} strokeWidth={1} />
      <Rect id="arm-r" x={82} y={40} width={10} height={22} rx={5}
        fill={fill('arm-r', highlight)} stroke={stroke('arm-r', highlight)} strokeWidth={1} />

      {/* ── Forearms ─────────────────────────────────────── */}
      <Rect x={29} y={63} width={8} height={16} rx={4} fill={INACTIVE} stroke={BODY_STROKE} strokeWidth={1} />
      <Rect x={83} y={63} width={8} height={16} rx={4} fill={INACTIVE} stroke={BODY_STROKE} strokeWidth={1} />

      {/* ── Chest ────────────────────────────────────────── */}
      <Path id="chest"
        d="M47 27 Q60 24 73 27 L76 48 Q60 52 44 48 Z"
        fill={fill('chest', highlight)} stroke={stroke('chest', highlight)} strokeWidth={1.2} />

      {/* ── Back (drawn behind — same area, lighter) ─────── */}
      {/* Not visible from front — used only for StackCard/back workouts */}

      {/* ── Abs ──────────────────────────────────────────── */}
      <Path id="abs"
        d="M51 49 Q60 47 69 49 L68 70 Q60 72 52 70 Z"
        fill={fill('abs', highlight)} stroke={stroke('abs', highlight)} strokeWidth={1} />
      {/* Ab grid lines */}
      <Path d="M52 56 Q60 55 68 56" fill="none" stroke={BODY_STROKE} strokeWidth={0.7} />
      <Path d="M52 63 Q60 62 68 63" fill="none" stroke={BODY_STROKE} strokeWidth={0.7} />
      <Path d="M60 49 L60 70" fill="none" stroke={BODY_STROKE} strokeWidth={0.7} />

      {/* ── Hip / waist ──────────────────────────────────── */}
      <Path d="M50 70 Q60 74 70 70 L72 80 Q60 83 48 80 Z"
        fill={INACTIVE} stroke={BODY_STROKE} strokeWidth={1} />

      {/* ── Legs / quads ─────────────────────────────────── */}
      <Rect id="leg-l" x={47} y={80} width={12} height={24} rx={6}
        fill={fill('leg-l', highlight)} stroke={stroke('leg-l', highlight)} strokeWidth={1.2} />
      <Rect id="leg-r" x={61} y={80} width={12} height={24} rx={6}
        fill={fill('leg-r', highlight)} stroke={stroke('leg-r', highlight)} strokeWidth={1.2} />

      {/* ── Calves ───────────────────────────────────────── */}
      <Rect id="calf-l" x={48} y={105} width={10} height={12} rx={5}
        fill={fill('calf-l', highlight)} stroke={stroke('calf-l', highlight)} strokeWidth={1} />
      <Rect id="calf-r" x={62} y={105} width={10} height={12} rx={5}
        fill={fill('calf-r', highlight)} stroke={stroke('calf-r', highlight)} strokeWidth={1} />
    </Svg>
  );
}
