import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg';
import { WorkoutState, distributeVolume, beastLabel } from '../types/workoutState';

export type ShareCardContentProps = {
  data: WorkoutState;
  session?: any; // optional full session payload with exercises
  history?: any[]; // optional saved sessions for PR detection
};

const theme = {
  bg: '#05060D',
  panel: '#0B0F1D',
  accent: '#6AF3FF',
  accentAlt: '#42B6FF',
  textPrimary: '#E9EEFF',
  textSecondary: '#A5B4D6',
  divider: 'rgba(255,255,255,0.08)',
};

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function buildPulsePath(values: number[], width: number, height: number) {
  if (!values.length) return '';
  const step = values.length === 1 ? width : width / (values.length - 1);
  const pts = values.map((v, i) => {
    const x = i * step;
    const y = height - v * height;
    return [x, y];
  });
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i += 1) d += ` L ${pts[i][0]} ${pts[i][1]}`;
  d += ` L ${width} ${height} L 0 ${height} Z`;
  return d;
}

function maxSetWeight(ex: any) {
  return (ex.sets || []).reduce((m: number, st: any) => Math.max(m, Number(st.weight) || 0), 0);
}

function badgeTier(prev: number, curr: number) {
  if (prev <= 0 && curr > 0) return 'new';
  if (prev <= 0) return '';
  const pct = (curr - prev) / prev;
  if (pct >= 0.15) return 'gold';
  if (pct >= 0.08) return 'silver';
  if (pct >= 0.03) return 'bronze';
  return '';
}

const BADGE_TIERS = ['gold', 'silver', 'bronze', 'new', 'ghost'] as const;
type BadgeTierLiteral = (typeof BADGE_TIERS)[number];
type BadgeStyleKey = `badge_${BadgeTierLiteral}`;
type BadgeTextStyleKey = `badgeText_${BadgeTierLiteral}`;

const isBadgeTier = (value: string): value is BadgeTierLiteral =>
	BADGE_TIERS.includes(value as BadgeTierLiteral);

const resolveBadgeKeys = (tier?: string | null): { badge: BadgeStyleKey; text: BadgeTextStyleKey } => {
	const normalized: BadgeTierLiteral = tier && isBadgeTier(tier) ? tier : 'ghost';
	return {
		badge: `badge_${normalized}` as BadgeStyleKey,
		text: `badgeText_${normalized}` as BadgeTextStyleKey,
	};
};

export default function ShareCardContent({ data, session, history }: ShareCardContentProps) {
  const slices = useMemo(() => distributeVolume(data), [data]);
  const maxVolume = Math.max(1, ...slices.map(v => v.volumeKg));
  const label = beastLabel(data.topLiftWeight);
  const normalizedSeries = slices
    .slice(0, 8)
    .map(s => clamp(s.volumeKg / maxVolume, 0.05, 1));
  const momentumPath = buildPulsePath(normalizedSeries, 620, 180);

  function computePRs(session: any, history: any[] = []) {
    const result: Record<string, { isPR: boolean; prevMax: number; current: number; tier: string }> = {};
    if (!session || !Array.isArray(session.workout)) return result;
    // Build previous max weight per exercise from history
    const prevMaxMap: Record<string, number> = {};
    for (const s of history) {
      if (!s || !Array.isArray(s.workout)) continue;
      for (const ex of s.workout) {
        const name = ex.name;
        const maxW = (ex.sets || []).reduce((m: number, st: any) => Math.max(m, Number(st.weight) || 0), 0);
        prevMaxMap[name] = Math.max(prevMaxMap[name] || 0, maxW);
      }
    }

    for (const ex of session.workout) {
      const name = ex.name;
      const currMax = maxSetWeight(ex);
      const prev = prevMaxMap[name] || 0;
      const tier = badgeTier(prev, currMax);
      const isPR = tier !== '';
      result[name] = { isPR, prevMax: prev, current: currMax, tier };
    }
    return result;
  }

  const prs = computePRs(session, history);
  const duration = session?.duration_minutes ?? session?.durationMinutes ?? null;
  const rpe = session?.rpe ?? null;

  return (
    <View style={styles.canvas}>
      <View style={styles.backgroundOverlay} pointerEvents="none">
        <Svg width="100%" height="100%">
          <Defs>
            <LinearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <Stop offset="0%" stopColor="#0E1428" stopOpacity="0.9" />
              <Stop offset="100%" stopColor="#05060D" stopOpacity="1" />
            </LinearGradient>
            <LinearGradient id="heroGlow" x1="0%" y1="0%" x2="0%" y2="100%">
              <Stop offset="0%" stopColor={theme.accent} stopOpacity="0.18" />
              <Stop offset="100%" stopColor={theme.accentAlt} stopOpacity="0" />
            </LinearGradient>
          </Defs>
          <Rect x="-40" y="-80" width="1180" height="2100" fill="url(#bgGradient)" />
          <Circle cx="860" cy="320" r="240" fill="url(#heroGlow)" />
          <Circle cx="220" cy="540" r="180" fill="url(#heroGlow)" />
        </Svg>
      </View>

      <View style={styles.headerRow}>
        <View style={styles.brandPill}>
          <Text style={styles.brandPillText}>VPULZ</Text>
        </View>
        <Text style={styles.headerDate}>{label} • {data.topLiftWeight} kg</Text>
      </View>

      <View style={styles.heroBlock}>
        <Text style={styles.subhead}>Workout Complete</Text>
        <Text style={styles.workoutName}>MUSCLE FOCUS</Text>
        <Text style={styles.heroValue}>{data.totalVolume.toLocaleString('en-US')} KG</Text>
        <Text style={styles.heroLabel}>TOTAL VOLUME</Text>
      </View>

      <View style={styles.cardRow}>
        <View style={styles.metricCard}>
          <Text style={styles.metricLabel}>Top Lift</Text>
          <Text style={styles.metricValue}>{data.topLiftWeight} kg</Text>
          <Text style={styles.metricHint}>{label}</Text>
        </View>
        <View style={styles.metricCard}>
          <Text style={styles.metricLabel}>Muscle Groups</Text>
          <Text style={styles.metricValue}>{data.muscleGroups.length}</Text>
          <Text style={styles.metricHint}>Tracked targets</Text>
        </View>
        <View style={styles.metricCard}>
          <Text style={styles.metricLabel}>Heaviest Group</Text>
          <Text style={styles.metricValue}>{slices[0]?.name ?? '-'}</Text>
          <Text style={styles.metricHint}>{slices[0]?.volumeKg.toLocaleString('en-US') ?? 0} kg</Text>
        </View>
        <View style={styles.metricCard}>
          <Text style={styles.metricLabel}>Duration</Text>
          <Text style={styles.metricValue}>{duration ?? '—'} {duration ? 'min' : ''}</Text>
          <Text style={styles.metricHint}>Session length</Text>
        </View>
        <View style={styles.metricCard}>
          <Text style={styles.metricLabel}>RPE</Text>
          <Text style={styles.metricValue}>{rpe ?? '—'}</Text>
          <Text style={styles.metricHint}>Effort</Text>
        </View>
      </View>

      <View style={styles.chartPanel}>
        <View style={styles.panelHeader}>
          <Text style={styles.panelTitle}>Volume Momentum</Text>
          <Text style={styles.panelMeta}>Live preview</Text>
        </View>
        <Svg width="100%" height={200}>
          <Defs>
            <LinearGradient id="pulseFill" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0%" stopColor={theme.accent} stopOpacity="0.45" />
              <Stop offset="100%" stopColor={theme.accentAlt} stopOpacity="0.05" />
            </LinearGradient>
          </Defs>
          <Path d={momentumPath} fill="url(#pulseFill)" />
          {normalizedSeries.map((v, idx) => {
            const x = normalizedSeries.length === 1 ? 0 : (idx / (normalizedSeries.length - 1)) * 620;
            const y = 180 - v * 180;
            return <Circle key={idx} cx={x} cy={y} r={4} fill={theme.accent} />;
          })}
        </Svg>
      </View>

      <View style={styles.barPanel}>
        <View style={styles.panelHeader}>
          <Text style={styles.panelTitle}>Volume by Group</Text>
          <Text style={styles.panelMeta}>Top movers</Text>
        </View>
        <View style={styles.barsRow}>
          {slices.map((item, idx) => {
            const barWidth = 44;
            const gap = 24;
            const height = (item.volumeKg / maxVolume) * 180;
            return (
              <View key={item.name} style={{ width: barWidth, alignItems: 'center', marginRight: idx === slices.length - 1 ? 0 : gap }}>
                <View style={[styles.barShell, { height: 200 }]}>
                  <View style={[styles.barFill, { height }]} />
                </View>
                <Text style={styles.barLabel} numberOfLines={1}>
                  {item.name}
                </Text>
                <Text style={styles.barValue}>{item.volumeKg.toLocaleString('en-US')} kg</Text>
              </View>
            );
          })}
        </View>
        {session && Array.isArray(session.workout) ? (
          <View style={{ marginTop: 18 }}>
            <View style={[styles.panelHeader, { marginBottom: 4 }]}>
              <Text style={styles.panelTitle}>Exercises</Text>
              <Text style={styles.panelMeta}>PR badge when best</Text>
            </View>
            <View style={{ marginTop: 4 }}>
              {session.workout.map((ex: any, i: number) => {
                const pr = prs[ex.name];
                const maxW = maxSetWeight(ex);
                return (
                  <View key={ex.name + i} style={styles.exerciseRow}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.exerciseName}>{ex.name}</Text>
                      <Text style={styles.exerciseSets} numberOfLines={1}>{(ex.sets || []).map((s: any) => `${s.reps}×${s.weight}`).join(', ')}</Text>
                    </View>
                    <View style={{ alignItems: 'flex-end' }}>
                      <Text style={styles.exerciseWeight}>{maxW} kg</Text>
                      {pr ? (() => {
                        const { badge, text } = resolveBadgeKeys(pr.tier);
                        return (
                          <View style={[styles.badge, styles[badge]]}>
                            <Text style={styles[text]}>{pr.tier ? pr.tier.toUpperCase() : 'PREV'}</Text>
                          </View>
                        );
                      })() : null}
                    </View>
                  </View>
                );
              })}
            </View>
          </View>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  canvas: {
    width: 1080,
    height: 1920,
    backgroundColor: theme.bg,
    paddingHorizontal: 72,
    paddingVertical: 64,
    justifyContent: 'flex-start',
  },
  backgroundOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandPill: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: theme.divider,
  },
  brandPillText: {
    color: theme.textPrimary,
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 3,
  },
  headerDate: {
    color: theme.textSecondary,
    fontSize: 20,
  },
  heroBlock: {
    marginTop: 48,
  },
  subhead: {
    color: theme.textSecondary,
    fontSize: 22,
    letterSpacing: 2,
    marginBottom: 8,
  },
  workoutName: {
    color: theme.textPrimary,
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 12,
  },
  heroValue: {
    color: theme.accent,
    fontSize: 96,
    fontWeight: '900',
    letterSpacing: 1,
  },
  heroLabel: {
    color: theme.textPrimary,
    fontSize: 26,
    fontWeight: '700',
    letterSpacing: 6,
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 32,
    flexWrap: 'wrap',
    gap: 12,
  },
  metricCard: {
    flexBasis: '48%',
    flexGrow: 1,
    padding: 22,
    backgroundColor: theme.panel,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.divider,
  },
  metricLabel: {
    color: theme.textSecondary,
    fontSize: 18,
    marginBottom: 6,
  },
  metricValue: {
    color: theme.textPrimary,
    fontSize: 32,
    fontWeight: '800',
  },
  metricHint: {
    color: theme.textSecondary,
    fontSize: 16,
    marginTop: 4,
  },
  chartPanel: {
    marginTop: 32,
    padding: 22,
    backgroundColor: theme.panel,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.divider,
  },
  panelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  panelTitle: {
    color: theme.textPrimary,
    fontSize: 24,
    fontWeight: '700',
  },
  panelMeta: {
    color: theme.textSecondary,
    fontSize: 16,
  },
  barPanel: {
    marginTop: 22,
    padding: 22,
    backgroundColor: theme.panel,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.divider,
  },
  barsRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    flexWrap: 'wrap',
  },
  barShell: {
    width: '100%',
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.06)',
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  barFill: {
    width: '100%',
    backgroundColor: theme.accent,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  barLabel: {
    color: theme.textSecondary,
    fontSize: 16,
    marginTop: 8,
  },
  barValue: {
    color: theme.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  exerciseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: theme.divider,
  },
  exerciseName: {
    color: theme.textPrimary,
    fontWeight: '700',
    fontSize: 18,
  },
  exerciseSets: {
    color: theme.textSecondary,
    fontFamily: 'monospace',
    marginTop: 2,
  },
  exerciseWeight: {
    color: theme.textPrimary,
    fontWeight: '800',
    fontSize: 18,
  },
  badge: {
    marginTop: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
  },
  badge_gold: {
    backgroundColor: 'rgba(255,215,0,0.16)',
    borderColor: '#FACC15',
  },
  badge_silver: {
    backgroundColor: 'rgba(226,232,240,0.12)',
    borderColor: '#E2E8F0',
  },
  badge_bronze: {
    backgroundColor: 'rgba(205,127,50,0.14)',
    borderColor: '#D97706',
  },
  badge_new: {
    backgroundColor: 'rgba(106,243,255,0.12)',
    borderColor: theme.accent,
  },
  badge_ghost: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderColor: theme.divider,
  },
  badgeText_gold: {
    color: '#FACC15',
    fontWeight: '800',
    letterSpacing: 1,
  },
  badgeText_silver: {
    color: '#E2E8F0',
    fontWeight: '800',
    letterSpacing: 1,
  },
  badgeText_bronze: {
    color: '#D97706',
    fontWeight: '800',
    letterSpacing: 1,
  },
  badgeText_new: {
    color: theme.accent,
    fontWeight: '800',
    letterSpacing: 1,
  },
  badgeText_ghost: {
    color: theme.textSecondary,
    fontWeight: '700',
  },
});
