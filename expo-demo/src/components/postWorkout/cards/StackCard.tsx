import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { MuscleBody } from '../ui/MuscleBody';
import type { ExerciseEntry, WorkoutSummaryData } from '../core/types';
import { C } from '../ui/cardTheme';

interface Props { data: WorkoutSummaryData }

function getExercises(data: WorkoutSummaryData): ExerciseEntry[] {
  if (data.exerciseList?.length) return data.exerciseList;
  return data.prs.map((pr) => ({ name: pr.exerciseName, topWeight: pr.newWeight, unit: 'kg' }));
}

export function StackCard({ data }: Props) {
  const exercises = getExercises(data);
  const dominant  = data.muscleLoads.slice().sort((a,b) => b.volume - a.volume)[0]?.muscle ?? 'core';
  const group     = data.muscleGroup ?? data.workoutType ?? data.workoutName;

  return (
    <View style={s.root}>
      <Text style={s.header}>VPULZ SESSION</Text>

      <View style={s.heroRow}>
        <View style={s.heroLeft}>
          <Text style={s.heroNum}>{data.exercisesCount}</Text>
          <Text style={s.heroUnit}>EXR</Text>
        </View>
        <MuscleBody size={110} highlight={dominant} />
      </View>
      <Text style={s.heroSub}>{group.toUpperCase()} · {data.durationMinutes} MIN</Text>

      <View style={s.divider} />

      {/* Exercise list */}
      <View style={s.list}>
        {exercises.slice(0, 7).map((ex, i) => (
          <View key={`${ex.name}-${i}`} style={s.row}>
            <View style={s.rowLeft}>
              <View style={s.dot} />
              <Text style={s.rowNum}>{String(i + 1).padStart(2, '0')}</Text>
              <Text style={s.rowName} numberOfLines={1}>{ex.name}</Text>
            </View>
            <Text style={s.rowWeight}>
              {ex.topWeight > 0 ? `${ex.topWeight} ${ex.unit}` : ex.unit}
            </Text>
          </View>
        ))}
      </View>

      <View style={s.divider} />

      <View style={s.totals}>
        <View style={s.totalRow}>
          <Text style={s.totalLabel}>TOTAL VOLUME</Text>
          <Text style={s.totalVal}>{data.totalVolume.toLocaleString('en-US')} kg</Text>
        </View>
        <View style={s.totalRow}>
          <Text style={s.totalLabel}>SETS · REPS</Text>
          <Text style={s.totalVal}>{data.totalSets} · {data.totalReps ?? '—'}</Text>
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
  root: { flex: 1, backgroundColor: C.bgPrimary, borderRadius: 16, padding: 20, gap: 10, overflow: 'hidden' },
  header: { color: C.muted, fontSize: 10, fontWeight: '700', letterSpacing: 4, textAlign: 'center' },
  heroRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  heroLeft: { flexDirection: 'row', alignItems: 'flex-end', gap: 6 },
  heroNum: { color: C.white, fontSize: 72, fontWeight: '900', lineHeight: 76 },
  heroUnit: { color: C.white, fontSize: 22, fontWeight: '800', letterSpacing: 4, paddingBottom: 10 },
  heroSub: { color: C.accent, fontSize: 12, fontWeight: '600', textAlign: 'center', letterSpacing: 1 },
  divider: { height: 1, backgroundColor: C.surface },
  list: { gap: 7 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rowLeft: { flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1 },
  dot: { width: 5, height: 5, borderRadius: 3, backgroundColor: C.accent },
  rowNum: { color: C.subtle, fontSize: 11, fontWeight: '700' },
  rowName: { color: C.white, fontSize: 13, fontWeight: '600', flex: 1 },
  rowWeight: { color: C.muted, fontSize: 12, fontWeight: '800' },
  totals: { gap: 4 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between' },
  totalLabel: { color: C.muted, fontSize: 9, fontWeight: '700', letterSpacing: 2 },
  totalVal: { color: C.white, fontSize: 13, fontWeight: '700' },
  footer: { alignItems: 'center', gap: 4 },
  footerSub: { color: C.muted, fontSize: 10, fontWeight: '500' },
  footerBrand: { color: C.white, fontSize: 18, fontWeight: '900', letterSpacing: 5 },
});
