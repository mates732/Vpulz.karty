import React, { forwardRef, Ref } from 'react';
import { View, Text, StyleSheet, Platform, Dimensions, View as RNView } from 'react-native';

const { width } = Dimensions.get('window');
const CARD_WIDTH = Math.round(width * 0.9);
const CARD_PADDING = 22;

type ProcessedExercise = {
  name: string;
  sets: Array<{ reps: number; weight: number; volume: number; notes: string }>;
  stats: {
    avgReps: number;
    avgWeight: number;
    volume: number;
    maxWeight: number;
  };
  pr: { previous: number; current: number; improved: boolean };
};

type SessionResult = {
  dateLabel: string;
  durationSec: number;
  totalVolume: number;
  totalWeight: number;
  totalSets: number;
  avgWeight: number;
  intensity: number;
  prevVolume: number;
  exercises: ProcessedExercise[];
};

interface PostWorkoutCardProps {
  session: SessionResult;
  topExercise?: ProcessedExercise;
}

const PostWorkoutCard = forwardRef<RNView, PostWorkoutCardProps>(
  ({ session, topExercise }, ref: Ref<RNView>) => {
    if (!session) return null;
    return (
      <View ref={ref} style={styles.card}>
        <Text style={styles.title}>Workout Summary</Text>
        <Text style={styles.date}>{session.dateLabel}</Text>
        <View style={styles.metricsRow}>
          <View style={styles.metricBox}>
            <Text style={styles.metricValue}>{formatTime(session.durationSec)}</Text>
            <Text style={styles.metricLabel}>Duration</Text>
          </View>
          <View style={styles.metricBox}>
            <Text style={styles.metricValue}>{Math.round(session.totalVolume)} kg</Text>
            <Text style={styles.metricLabel}>Total Volume</Text>
          </View>
          <View style={styles.metricBox}>
            <Text style={styles.metricValue}>{session.totalSets}</Text>
            <Text style={styles.metricLabel}>Total Sets</Text>
          </View>
        </View>
        {topExercise && (
          <View style={styles.topExerciseBox}>
            <Text style={styles.topExerciseTitle}>Top Exercise</Text>
            <Text style={styles.topExerciseName}>{topExercise.name}</Text>
            <Text style={styles.topExerciseStats}>{topExercise.stats.volume} kg • {topExercise.sets.length} sets</Text>
          </View>
        )}
        <Text style={styles.comparison}>{getComparison(session)}</Text>
        <Text style={styles.branding}>Vpulz</Text>
      </View>
    );
  }
);

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}m ${s}s`;
}

function getComparison(session: SessionResult): string {
  if (!session.prevVolume) return '';
  const delta = session.totalVolume - session.prevVolume;
  if (Math.abs(delta) < 1) return 'Same as last session';
  return delta > 0 ? `+${Math.round(delta)} kg vs last` : `${Math.round(delta)} kg vs last`;
}

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    alignSelf: 'center',
    backgroundColor: '#151C2F',
    borderRadius: 24,
    padding: CARD_PADDING,
    marginVertical: 18,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#22304D',
    overflow: 'hidden',
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#E5ECF5',
    textAlign: 'center',
    marginBottom: 2,
  },
  date: {
    color: '#8BA2C2',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 12,
  },
  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 18,
    gap: 8,
  },
  metricBox: {
    flex: 1,
    alignItems: 'center',
    padding: 4,
  },
  metricValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#7CFF6B',
    marginBottom: 2,
  },
  metricLabel: {
    color: '#8BA2C2',
    fontSize: 13,
  },
  topExerciseBox: {
    backgroundColor: '#18213A',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    alignItems: 'center',
  },
  topExerciseTitle: {
    color: '#00D1FF',
    fontWeight: '700',
    fontSize: 13,
    marginBottom: 2,
  },
  topExerciseName: {
    color: '#E5ECF5',
    fontWeight: '700',
    fontSize: 16,
  },
  topExerciseStats: {
    color: '#8BA2C2',
    fontSize: 13,
    marginTop: 2,
  },
  comparison: {
    color: '#7CFF6B',
    fontWeight: '600',
    fontSize: 15,
    textAlign: 'center',
    marginVertical: 8,
  },
  branding: {
    color: '#8BA2C2',
    fontSize: 12,
    textAlign: 'right',
    marginTop: 10,
    opacity: 0.7,
    fontWeight: '600',
  },
});

export default PostWorkoutCard;
