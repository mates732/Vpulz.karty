/**
 * VpulzShareCardTx.tsx
 * Single-card share image — attach a ref and capture with react-native-view-shot.
 *
 * Usage:
 *   const shareRef = useRef<View>(null);
 *   <VpulzShareCardTx ref={shareRef} data={workoutSummaryData} />
 *   const uri = await captureRef(shareRef, { format: 'jpg', quality: 0.95 });
 */

import React, { forwardRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { WorkoutSummaryData } from '../core/types';

const RED = '#ff3b30';
const BG = '#121212';
const SURFACE = '#1e1e1e';
const WHITE = '#ffffff';
const MUTED = '#888888';
const BORDER = '#2c2c2c';

interface Props {
  data: WorkoutSummaryData;
}

export const VpulzShareCardTx = forwardRef<View, Props>(({ data }, ref) => {
  const pr = data.prs[0];
  const topEx = data.topSetExercise ?? pr?.exerciseName ?? data.exerciseList?.[0]?.name ?? '—';
  const topW = data.topSetWeight ?? pr?.newWeight ?? 0;
  const prevW = pr?.oldWeight ?? 0;
  const delta = prevW > 0 ? ((topW - prevW) / prevW) * 100 : 0;
  const progressFraction = prevW > 0 ? Math.min(topW / (prevW * 1.5), 1) : 0.75;

  const stats: { label: string; value: string }[] = [
    { label: 'VOLUME', value: `${(data.totalVolume / 1000).toFixed(1)}k kg` },
    { label: 'SETS', value: `${data.totalSets}` },
    { label: 'EXERCISES', value: `${data.exercisesCount}` },
    { label: 'TOP SET', value: `${topW} kg` },
  ];

  return (
    <View ref={ref} style={s.root}>
      {/* ─ Header ────────────────────────────────────────────────── */}
      <View style={s.header}>
        <View>
          <Text style={s.brand}>VPULZ</Text>
          <Text style={s.subtitle}>{data.date}</Text>
        </View>
        <View style={s.durationBadge}>
          <Text style={s.durationNum}>{data.durationMinutes}</Text>
          <Text style={s.durationLabel}>MIN</Text>
        </View>
      </View>

      {/* ─ Divider ───────────────────────────────────────────────── */}
      <View style={s.divider} />

      {/* ─ Stat grid (2 × 2) ─────────────────────────────────────── */}
      <View style={s.grid}>
        {stats.map((stat, i) => (
          <View
            key={stat.label}
            style={[s.cell, i % 2 === 0 ? s.cellLeft : null]}
          >
            <Text style={s.cellLabel}>{stat.label}</Text>
            <Text style={s.cellValue}>{stat.value}</Text>
          </View>
        ))}
      </View>

      {/* ─ Divider ───────────────────────────────────────────────── */}
      <View style={s.divider} />

      {/* ─ Top exercise block ────────────────────────────────────── */}
      <View style={s.exBlock}>
        <View style={s.exHeader}>
          <Text style={s.exName} numberOfLines={1}>{topEx.toUpperCase()}</Text>
          {delta !== 0 && (
            <View style={s.deltaBadge}>
              <Text style={s.deltaText}>
                {delta > 0 ? '+' : ''}{delta.toFixed(1)}%
              </Text>
            </View>
          )}
        </View>

        <View style={s.weights}>
          {prevW > 0 && (
            <>
              <Text style={s.prevWeight}>{prevW} kg</Text>
              <Text style={s.arrow}> ──▶ </Text>
            </>
          )}
          <Text style={s.newWeight}>{topW} kg</Text>
        </View>

        {/* Progress bar */}
        <View style={s.barTrack}>
          <View style={[s.barFill, { width: `${Math.round(progressFraction * 100)}%` }]} />
        </View>
      </View>

      {/* ─ Footer ────────────────────────────────────────────────── */}
      <View style={s.footer}>
        <Text style={s.footerText}>Train With Data.</Text>
        <Text style={s.footerBrand}>VPULZ</Text>
      </View>
    </View>
  );
});

VpulzShareCardTx.displayName = 'VpulzShareCardTx';

const s = StyleSheet.create({
  root: {
    width: 340,
    backgroundColor: BG,
    borderRadius: 18,
    padding: 22,
    gap: 16,
    borderWidth: 1,
    borderColor: BORDER,
  },
  // Header
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  brand: { color: WHITE, fontSize: 20, fontWeight: '900', letterSpacing: 4 },
  subtitle: { color: MUTED, fontSize: 11, fontWeight: '500', marginTop: 2 },
  durationBadge: {
    backgroundColor: SURFACE,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: RED,
  },
  durationNum: { color: RED, fontSize: 28, fontWeight: '900', lineHeight: 30 },
  durationLabel: { color: MUTED, fontSize: 10, fontWeight: '700', letterSpacing: 2 },
  divider: { height: 1, backgroundColor: BORDER },
  // Stat grid
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  cell: {
    width: '50%',
    paddingVertical: 10,
    paddingRight: 12,
  },
  cellLeft: { borderRightWidth: 1, borderRightColor: BORDER, paddingLeft: 0, paddingRight: 16 },
  cellLabel: { color: MUTED, fontSize: 10, fontWeight: '700', letterSpacing: 2 },
  cellValue: { color: WHITE, fontSize: 20, fontWeight: '800', marginTop: 3 },
  // Exercise block
  exBlock: { gap: 8 },
  exHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  exName: { color: MUTED, fontSize: 11, fontWeight: '700', letterSpacing: 2, flex: 1 },
  deltaBadge: {
    backgroundColor: RED,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  deltaText: { color: WHITE, fontSize: 11, fontWeight: '800' },
  weights: { flexDirection: 'row', alignItems: 'baseline' },
  prevWeight: { color: MUTED, fontSize: 16, fontWeight: '600' },
  arrow: { color: MUTED, fontSize: 14 },
  newWeight: { color: WHITE, fontSize: 30, fontWeight: '900' },
  barTrack: {
    height: 4,
    backgroundColor: BORDER,
    borderRadius: 2,
    overflow: 'hidden',
  },
  barFill: { height: '100%', backgroundColor: RED, borderRadius: 2 },
  // Footer
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  footerText: { color: MUTED, fontSize: 11, fontWeight: '500' },
  footerBrand: { color: WHITE, fontSize: 13, fontWeight: '900', letterSpacing: 3 },
});
