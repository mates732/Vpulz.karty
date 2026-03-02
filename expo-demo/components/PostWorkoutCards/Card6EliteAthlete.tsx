import React, { forwardRef, useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const CARD_SIZE = Math.round(width * 0.9);

interface CardProps {
  data: Record<string, any>;
  onReadyChange?: (ready: boolean) => void;
}

const Card6EliteAthlete = forwardRef<View, CardProps>(({ data, onReadyChange }, ref) => {
  useEffect(() => {
    onReadyChange?.(true);
  }, [onReadyChange]);

  return (
    <View ref={ref} style={styles.card} collapsable={false}>
      <Text style={styles.label}>SESSION SUMMARY</Text>

      <View style={styles.statBlock}>
        <Text style={styles.statValue}>{data.DURATION}</Text>
        <Text style={styles.statLabel}>Duration</Text>
      </View>
      <View style={styles.statBlock}>
        <Text style={styles.statValue}>{data.TOTAL_VOLUME}</Text>
        <Text style={styles.statLabel}>Total Volume</Text>
      </View>
      <View style={styles.statBlock}>
        <Text style={styles.statValue}>{data.TOTAL_SETS}</Text>
        <Text style={styles.statLabel}>Total Sets</Text>
      </View>
      <View style={styles.statBlock}>
        <Text style={styles.statValue}>{data.AVG_WEIGHT}</Text>
        <Text style={styles.statLabel}>Average Weight</Text>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  card: {
    width: CARD_SIZE,
    height: CARD_SIZE,
    alignSelf: 'center',
    backgroundColor: '#111418',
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
  statBlock: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 32,
    color: '#FFFFFF',
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  statLabel: {
    fontSize: 12,
    color: '#7B8088',
    fontWeight: '600',
    marginTop: 4,
  },
});

export default Card6EliteAthlete;
