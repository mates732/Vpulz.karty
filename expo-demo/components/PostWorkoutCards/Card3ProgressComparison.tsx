import React, { forwardRef, useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const CARD_SIZE = Math.round(width * 0.9);

interface CardProps {
  data: Record<string, any>;
  onReadyChange?: (ready: boolean) => void;
}

const Card3ProgressComparison = forwardRef<View, CardProps>(({ data, onReadyChange }, ref) => {
  useEffect(() => {
    onReadyChange?.(true);
  }, [onReadyChange]);

  return (
    <View ref={ref} style={styles.card} collapsable={false}>
      <Text style={styles.label}>NEW PERSONAL RECORD</Text>

      <View style={styles.centerBlock}>
        <Text style={styles.exercise}>{data.TOP_EXERCISE || 'Top Exercise'}</Text>
        <Text style={styles.weight}>{data.TOP_WEIGHT} kg</Text>
        <Text style={styles.reps}>{data.TOP_REPS} reps</Text>
      </View>

      <View style={styles.divider} />

      <Text style={styles.footer}>{data.WORKOUT_DATE}</Text>
    </View>
  );
});

const styles = StyleSheet.create({
  card: {
    width: CARD_SIZE,
    height: CARD_SIZE,
    alignSelf: 'center',
    backgroundColor: '#0B0B0E',
    borderRadius: 24,
    padding: 24,
    justifyContent: 'space-between',
  },
  label: {
    fontSize: 12,
    color: '#7B8088',
    letterSpacing: 2,
    fontWeight: '600',
  },
  centerBlock: {
    alignItems: 'center',
  },
  exercise: {
    fontSize: 22,
    color: '#D6D8DD',
    fontWeight: '600',
    marginBottom: 8,
  },
  weight: {
    fontSize: 48,
    color: '#FFFFFF',
    fontWeight: '700',
    letterSpacing: -1,
  },
  reps: {
    fontSize: 18,
    color: '#D6D8DD',
    fontWeight: '600',
    marginTop: 6,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  footer: {
    fontSize: 12,
    color: '#7B8088',
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default Card3ProgressComparison;
