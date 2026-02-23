import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle, Line, Polygon, Text as SvgText } from 'react-native-svg';

export type MuscleGroup = 'Back' | 'Legs' | 'Chest' | 'Arms' | 'Core' | 'Shoulders';

export interface WorkoutData {
  duration: string;
  volume: number;
  sets: number;
  exercises: { name: string; sets: number }[];
  muscleDistribution: Record<MuscleGroup, number>;
  workoutIndex: number;
  username: string;
  phase: 'Maintenance Phase' | 'Cut' | 'Bulk' | string;
  bodyweightKg: number;
}

const CARD_BG = '#0B1222';
const BORDER = '#1E293B';
const LABEL = '#94A3B8';
const CYAN = '#00A3FF';

const HeaderModule: React.FC<{ workoutIndex: number; phase: string; bodyweightKg: number }> = ({
  workoutIndex,
  phase,
  bodyweightKg,
}) => (
  <View style={styles.headerRow}>
    <View>
      <Text style={styles.headerText}>Good job!</Text>
      <Text style={styles.subText}>This is your {workoutIndex}th workout • {phase} • {bodyweightKg}kg @ 198cm</Text>
    </View>
    <Text style={styles.emoji}>🎉</Text>
  </View>
);

const StatCard: React.FC<{ label: string; value: string; accent?: boolean }> = ({ label, value, accent }) => (
  <View style={styles.statCard}>
    <Text style={styles.label}>{label}</Text>
    <Text style={[styles.statValue, accent ? styles.cyanText : null]}>{value}</Text>
  </View>
);

const StatsGrid: React.FC<{ duration: string; volume: number; sets: number; exercises: number }> = ({
  duration,
  volume,
  sets,
  exercises,
}) => (
  <View style={styles.statsGrid}>
    <StatCard label="Duration" value={duration} />
    <StatCard label="Volume (kg)" value={volume.toLocaleString('en-US')} />
    <StatCard label="Sets" value={String(sets)} accent />
    <StatCard label="Exercises" value={String(exercises)} />
  </View>
);

const ExerciseList: React.FC<{ exercises: { name: string; sets: number }[] }> = ({ exercises }) => (
  <View style={styles.sectionCard}>
    <Text style={styles.label}>Exercises</Text>
    <View style={{ marginTop: 6 }}>
      {exercises.map((ex, idx) => (
        <View key={idx} style={styles.exerciseRow}>
          <Text style={[styles.exerciseCount, styles.cyanText]}>[{ex.sets}x]</Text>
          <Text style={styles.exerciseName}>{ex.name}</Text>
        </View>
      ))}
    </View>
  </View>
);

const MuscleRadar: React.FC<{ muscleDistribution: Record<MuscleGroup, number> }> = ({ muscleDistribution }) => {
  const groups: MuscleGroup[] = ['Back', 'Legs', 'Chest', 'Arms', 'Core', 'Shoulders'];
  const size = 220;
  const center = size / 2;
  const radius = 80;

  const polar = (value: number, index: number, total: number) => {
    const angle = (Math.PI * 2 * index) / total - Math.PI / 2;
    const r = radius * value;
    return [center + r * Math.cos(angle), center + r * Math.sin(angle)];
  };

  const points = groups
    .map((g, i) => polar(Math.max(0, Math.min(1, muscleDistribution[g] || 0)), i, groups.length))
    .map(([x, y]) => `${x},${y}`)
    .join(' ');

  return (
    <View style={styles.sectionCard}>
      <View style={styles.sectionHeader}>
        <Text style={styles.label}>Muscle Focus</Text>
        <Text style={styles.smallText}>0-100%</Text>
      </View>
      <Svg width={size} height={size}>
        {[0.25, 0.5, 0.75, 1].map((r, idx) => (
          <Circle key={idx} cx={center} cy={center} r={radius * r} fill="none" stroke={BORDER} strokeWidth={1} />
        ))}
        {groups.map((g, i) => {
          const [x, y] = polar(1, i, groups.length);
          const [tx, ty] = polar(1.12, i, groups.length);
          return (
            <React.Fragment key={g}>
              <Line x1={center} y1={center} x2={x} y2={y} stroke={BORDER} strokeWidth={1} />
              <SvgText
                x={tx}
                y={ty}
                fill={LABEL}
                fontSize={10}
                textAnchor="middle"
                alignmentBaseline="middle"
              >
                {g}
              </SvgText>
            </React.Fragment>
          );
        })}
        <Polygon points={points} fill="rgba(0,163,255,0.18)" stroke={CYAN} strokeWidth={2} />
        <Circle cx={center} cy={center} r={3} fill={CYAN} />
      </Svg>
    </View>
  );
};

const AnatomyVisualizer: React.FC = () => (
  <View style={styles.sectionCard}>
    <Text style={styles.label}>Anatomy Visualizer</Text>
    <View style={styles.anatomyGrid}>
      <View style={[styles.anatomyPane, { marginRight: 10 }]}>
        <Text style={[styles.smallText, styles.cyanText]}>Front • Cyan highlights</Text>
      </View>
      <View style={styles.anatomyPane}>
        <Text style={[styles.smallText, styles.cyanText]}>Back • Cyan highlights</Text>
      </View>
    </View>
  </View>
);

const FunComparisonCard: React.FC<{ volume: number }> = ({ volume }) => (
  <View style={styles.sectionCardRow}>
    <View>
      <Text style={styles.label}>Fun Fact</Text>
      <Text style={styles.headerText}>That's ~{Math.max(1, Math.round(volume / 8000))} T-Rex</Text>
      <Text style={styles.subText}>Total volume lifted: {volume.toLocaleString('en-US')} kg</Text>
    </View>
    <Text style={styles.funIcon}>🦖</Text>
  </View>
);

const FooterModule: React.FC<{ username: string }> = ({ username }) => (
  <View style={styles.footerRow}>
    <Text style={styles.brand}>Vpulz</Text>
    <Text style={styles.subText}>@{username}</Text>
  </View>
);

const VpulzShareCard: React.FC<{ data: WorkoutData }> = ({ data }) => {
  const exerciseCount = data.exercises.length;
  return (
    <View style={styles.shell}>
      <View style={styles.card}>
        <View style={styles.sectionSpacing}>
          <HeaderModule workoutIndex={data.workoutIndex} phase={data.phase} bodyweightKg={data.bodyweightKg} />
        </View>
        <View style={styles.sectionSpacing}>
          <StatsGrid duration={data.duration} volume={data.volume} sets={data.sets} exercises={exerciseCount} />
        </View>
        <View style={styles.sectionSpacing}>
          <ExerciseList exercises={data.exercises} />
        </View>
        <View style={styles.sectionSpacing}>
          <MuscleRadar muscleDistribution={data.muscleDistribution} />
        </View>
        <View style={styles.sectionSpacing}>
          <AnatomyVisualizer />
        </View>
        <View style={styles.sectionSpacing}>
          <FunComparisonCard volume={data.volume} />
        </View>
        <FooterModule username={data.username} />
      </View>
    </View>
  );
};

export default VpulzShareCard;

const styles = StyleSheet.create({
  shell: {
    backgroundColor: '#000',
    padding: 16,
  },
  card: {
    backgroundColor: CARD_BG,
    borderColor: BORDER,
    borderWidth: 1,
    borderRadius: 28,
    padding: 16,
  },
  sectionSpacing: { marginBottom: 12 },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  headerText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  subText: {
    color: LABEL,
    fontSize: 13,
    marginTop: 2,
  },
  emoji: { fontSize: 26 },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: '#0B1222',
    borderColor: BORDER,
    borderWidth: 1,
    borderRadius: 18,
    padding: 12,
    width: '48%',
    marginBottom: 8,
  },
  label: {
    color: LABEL,
    fontSize: 12,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  statValue: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    marginTop: 4,
  },
  cyanText: { color: CYAN },
  sectionCard: {
    backgroundColor: '#0B1222',
    borderColor: BORDER,
    borderWidth: 1,
    borderRadius: 18,
    padding: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  smallText: {
    color: LABEL,
    fontSize: 12,
  },
  exerciseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  exerciseCount: {
    fontWeight: '700',
    marginRight: 8,
  },
  exerciseName: {
    color: '#fff',
    fontSize: 15,
  },
  anatomyGrid: {
    flexDirection: 'row',
    marginTop: 10,
  },
  anatomyPane: {
    flex: 1,
    aspectRatio: 3 / 5,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: '#0F172A',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
  },
  sectionCardRow: {
    backgroundColor: '#0B1222',
    borderColor: BORDER,
    borderWidth: 1,
    borderRadius: 18,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  funIcon: { fontSize: 30 },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  brand: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
});
