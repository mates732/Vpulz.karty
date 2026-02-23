import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Defs, LinearGradient, Stop, Rect, Path, Circle } from 'react-native-svg';
import { WorkoutSummary } from '../types/workout';

export type ShareCardContentProps = {
  data: WorkoutSummary;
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

function formatDate(dateISO: string): string {
  const date = new Date(dateISO);
  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  };
  return date.toLocaleDateString(undefined, options);
}

function buildPulsePath(values: number[], width: number, height: number): string {
  if (!values.length) return '';
  const step = values.length === 1 ? width : width / (values.length - 1);
  const points = values.map((v, i) => {
    const x = i * step;
    const y = height - v * height;
    return [x, y];
  });

  let d = `M ${points[0][0]} ${points[0][1]}`;
  for (let i = 1; i < points.length; i += 1) {
    d += ` L ${points[i][0]} ${points[i][1]}`;
  }
  d += ` L ${width} ${height} L 0 ${height} Z`;
  return d;
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

export function ShareCardContent({ data }: ShareCardContentProps) {
  const maxVolume = Math.max(...data.volumeByExercise.map(v => v.volumeKg), 1);
  const series = data.volumeByExercise
    .slice(0, 8)
    .map(slice => clamp(slice.volumeKg / maxVolume, 0.05, 1));
  const momentumPath = buildPulsePath(series, 620, 180);
  const topExercises = data.volumeByExercise
    .slice()
    .sort((a, b) => b.volumeKg - a.volumeKg)
    .slice(0, 4);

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
        <Text style={styles.headerDate}>{formatDate(data.dateISO)}</Text>
      </View>

      <View style={styles.heroBlock}>
        <Text style={styles.subhead}>Workout Complete</Text>
        <Text style={styles.workoutName}>PUSH DAY / HYPERTROPHY</Text>
        <Text style={styles.heroValue}>{data.totalVolumeKg.toLocaleString('en-US')} KG</Text>
        <Text style={styles.heroLabel}>TOTAL VOLUME</Text>
      </View>

      <View style={styles.cardRow}>
        <View style={styles.metricCard}>
          <Text style={styles.metricLabel}>Duration</Text>
          <Text style={styles.metricValue}>{data.durationMinutes} min</Text>
          <Text style={styles.metricHint}>Session length</Text>
        </View>
        <View style={styles.metricCard}>
          <Text style={styles.metricLabel}>PRs</Text>
          <Text style={styles.metricValue}>{data.prsCount}</Text>
          <Text style={styles.metricHint}>New records</Text>
        </View>
        <View style={styles.metricCard}>
          <Text style={styles.metricLabel}>Intensity</Text>
          <Text style={styles.metricValue}>{data.intensityScore}%</Text>
          <Text style={styles.metricHint}>Effort score</Text>
        </View>
      </View>

      <View style={styles.chartPanel}>
        <View style={styles.panelHeader}>
          <Text style={styles.panelTitle}>Volume Momentum</Text>
          <Text style={styles.panelMeta}>High-fidelity 9:16 export</Text>
        </View>
        <Svg width="100%" height={200}>
          <Defs>
            <LinearGradient id="pulseFill" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0%" stopColor={theme.accent} stopOpacity="0.45" />
              <Stop offset="100%" stopColor={theme.accentAlt} stopOpacity="0.05" />
            </LinearGradient>
          </Defs>
          <Path d={momentumPath} fill="url(#pulseFill)" />
          {series.map((v, idx) => {
            const x = series.length === 1 ? 0 : (idx / (series.length - 1)) * 620;
            const y = 180 - v * 180;
            return <Circle key={idx} cx={x} cy={y} r={4} fill={theme.accent} />;
          })}
        </Svg>
      </View>

      <View style={styles.barPanel}>
        <View style={styles.panelHeader}>
          <Text style={styles.panelTitle}>Volume by Exercise</Text>
          <Text style={styles.panelMeta}>Top movers</Text>
        </View>
        <View style={styles.barsRow}>
          {data.volumeByExercise.map((item, idx) => {
            const barWidth = 44;
            const gap = 24;
            const height = (item.volumeKg / maxVolume) * 180;
            return (
              <View key={item.name} style={{ width: barWidth, alignItems: 'center', marginRight: idx === data.volumeByExercise.length - 1 ? 0 : gap }}>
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
      </View>

      <View style={styles.footerCard}>
        <View style={{ flex: 1 }}>
          <Text style={styles.footerTitle}>Join the Vpulz movement</Text>
          <Text style={styles.footerBody}>Built for athletes who want crisp, cyber-grade share cards every single session.</Text>
        </View>
        <View style={styles.footerChip}>
          <Text style={styles.footerChipText}>SHARE</Text>
        </View>
      </View>

      <View style={styles.exerciseList}>
        {topExercises.map(item => (
          <View key={item.name} style={styles.exerciseRow}>
            <Text style={styles.exerciseName}>{item.name}</Text>
            <Text style={styles.exerciseVolume}>{item.volumeKg.toLocaleString('en-US')} kg</Text>
          </View>
        ))}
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
    justifyContent: 'space-between',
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
    fontSize: 24,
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
    fontSize: 42,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 16,
  },
  heroValue: {
    color: theme.accent,
    fontSize: 120,
    fontWeight: '900',
    letterSpacing: 1,
  },
  heroLabel: {
    color: theme.textPrimary,
    fontSize: 34,
    fontWeight: '700',
    letterSpacing: 6,
  },
  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 32,
  },
  metricCard: {
    flex: 1,
    padding: 22,
    marginRight: 18,
    backgroundColor: theme.panel,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.divider,
  },
  metricLabel: {
    color: theme.textSecondary,
    fontSize: 20,
    marginBottom: 8,
  },
  metricValue: {
    color: theme.textPrimary,
    fontSize: 40,
    fontWeight: '800',
  },
  metricHint: {
    color: theme.textSecondary,
    fontSize: 18,
    marginTop: 6,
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
    fontSize: 26,
    fontWeight: '700',
  },
  panelMeta: {
    color: theme.textSecondary,
    fontSize: 18,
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
    fontSize: 18,
    marginTop: 8,
  },
  barValue: {
    color: theme.textPrimary,
    fontSize: 18,
    fontWeight: '700',
  },
  footerCard: {
    marginTop: 24,
    padding: 24,
    backgroundColor: theme.panel,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.divider,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  footerTitle: {
    color: theme.textPrimary,
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 6,
  },
  footerBody: {
    color: theme.textSecondary,
    fontSize: 20,
    maxWidth: 600,
  },
  footerChip: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 16,
    backgroundColor: theme.accent,
  },
  footerChipText: {
    color: '#04121C',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 2,
  },
  exerciseList: {
    marginTop: 20,
    borderTopWidth: 1,
    borderTopColor: theme.divider,
    paddingTop: 16,
  },
  exerciseRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  exerciseName: {
    color: theme.textPrimary,
    fontSize: 20,
    fontWeight: '700',
  },
  exerciseVolume: {
    color: theme.textSecondary,
    fontSize: 20,
  },
});

export default ShareCardContent;
