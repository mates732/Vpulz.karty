import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { MuscleBody } from '../ui/MuscleBody';
import type { WorkoutSummaryData } from '../core/types';
import { C } from '../ui/cardTheme';

interface Props { data: WorkoutSummaryData }

export function RecordCard({ data }: Props) {
  const pr       = data.prs[0];
  const exercise = pr?.exerciseName ?? data.topSetExercise ?? '—';
  const newW     = pr?.newWeight    ?? data.topSetWeight   ?? 0;
  const oldW     = pr?.oldWeight    ?? 0;
  const pct      = oldW > 0 ? ((newW - oldW) / oldW) * 100 : 0;
  const barFill  = oldW > 0 ? Math.min(newW / (oldW * 1.5), 1) : 0.8;
  const dominant = data.muscleLoads.slice().sort((a,b) => b.volume - a.volume)[0]?.muscle ?? 'chest';

  return (
    <View style={s.root}>
      <Text style={s.header}>VPULZ SESSION</Text>

      <View style={s.heroRow}>
        <View style={s.heroLeft}>
          <Text style={s.heroNum}>{newW}</Text>
          <Text style={s.heroUnit}>KG</Text>
        </View>
        <MuscleBody size={110} highlight={dominant} />
      </View>
      <Text style={s.heroSub}>★ New Personal Record ★</Text>

      <View style={s.divider} />

      <View style={s.grid}>
        <View style={[s.cell, s.bRight]}>
          <Text style={s.label}>EXERCISE</Text>
          <Text style={s.val} numberOfLines={2}>{exercise}</Text>
        </View>
        <View style={[s.cell, s.bLeft]}>
          <Text style={s.label}>PREVIOUS BEST</Text>
          <Text style={s.val}>{oldW > 0 ? `${oldW} kg` : '—'}</Text>
        </View>
        <View style={s.gridRow} />
        <View style={[s.cell, s.bRight]}>
          <Text style={s.label}>IMPROVEMENT</Text>
          <Text style={[s.val, { color: C.gold }]}>{pct > 0 ? `+${pct.toFixed(1)}%` : '—'}</Text>
        </View>
        <View style={[s.cell, s.bLeft]}>
          <Text style={s.label}>TOTAL PRs</Text>
          <Text style={s.val}>{data.prs.length}</Text>
        </View>
      </View>

      <View style={s.divider} />

      <View style={s.prog}>
        <Text style={s.progName}>{exercise}</Text>
        <View style={s.progWeights}>
          {oldW > 0 && <Text style={s.prevW}>{oldW} kg </Text>}
          {oldW > 0 && <Text style={s.arrow}>→ </Text>}
          <Text style={s.newW}>{newW} kg</Text>
        </View>
        {pct > 0 && <Text style={s.delta}>+{pct.toFixed(0)}%</Text>}
        <View style={s.barTrack}>
          <View style={[s.barFill, { width: `${Math.round(barFill * 100)}%` as any }]} />
        </View>
      </View>

      <View style={s.divider} />
      <View style={s.footer}>
        <Text style={s.footerSub}>Train With Data.</Text>
        <Text style={s.footerBrand}>VPULZ</Text>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bgPrimary, borderRadius: 16, padding: 20, gap: 12, overflow: 'hidden' },
  header: { color: C.muted, fontSize: 10, fontWeight: '700', letterSpacing: 4, textAlign: 'center' },
  heroRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  heroLeft: { flexDirection: 'row', alignItems: 'flex-end', gap: 6 },
  heroNum: { color: C.gold, fontSize: 72, fontWeight: '900', lineHeight: 76 },
  heroUnit: { color: C.gold, fontSize: 22, fontWeight: '800', letterSpacing: 4, paddingBottom: 10 },
  heroSub: { color: C.gold, fontSize: 13, fontWeight: '700', textAlign: 'center', letterSpacing: 1 },
  divider: { height: 1, backgroundColor: C.surface },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  cell: { width: '50%', paddingVertical: 10, paddingHorizontal: 2 },
  bRight: { paddingRight: 14 },
  bLeft: { paddingLeft: 14, borderLeftWidth: 1, borderLeftColor: C.surface },
  gridRow: { width: '100%', height: 1, backgroundColor: C.surface },
  label: { color: C.muted, fontSize: 9, fontWeight: '700', letterSpacing: 2 },
  val: { color: C.white, fontSize: 18, fontWeight: '800', marginTop: 3 },
  prog: { alignItems: 'center', gap: 6 },
  progName: { color: C.white, fontSize: 15, fontWeight: '700' },
  progWeights: { flexDirection: 'row', alignItems: 'baseline' },
  prevW: { color: C.muted, fontSize: 18, fontWeight: '600' },
  arrow: { color: C.muted, fontSize: 16 },
  newW: { color: C.gold, fontSize: 26, fontWeight: '900' },
  delta: { color: C.gold, fontSize: 18, fontWeight: '800' },
  barTrack: { width: '100%', height: 5, backgroundColor: C.surface, borderRadius: 3, overflow: 'hidden' },
  barFill: { height: '100%', backgroundColor: C.gold, borderRadius: 3 },
  footer: { alignItems: 'center', gap: 4 },
  footerSub: { color: C.muted, fontSize: 10, fontWeight: '500' },
  footerBrand: { color: C.white, fontSize: 18, fontWeight: '900', letterSpacing: 5 },
});
