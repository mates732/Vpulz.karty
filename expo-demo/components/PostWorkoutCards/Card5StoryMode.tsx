import React, { forwardRef, useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');
const CARD_SIZE = Math.round(width * 0.9);

interface CardProps {
  data: Record<string, any>;
  onReadyChange?: (ready: boolean) => void;
}

const Card5StoryMode = forwardRef<View, CardProps>(({ data, onReadyChange }, ref) => {
  useEffect(() => {
    onReadyChange?.(true);
  }, [onReadyChange]);

  const score = Math.min(100, Math.round((Number(data.INTENSITY_SCORE) || 0) * 10));

  return (
    <View ref={ref} style={styles.card} collapsable={false}>
      <Text style={styles.label}>PERFORMANCE SCORE</Text>

      <View style={styles.centerBlock}>
        <View style={styles.scoreCircle}>
          <Text style={styles.scoreText}>{score}</Text>
        </View>
        <Text style={styles.subtitle}>PERFORMANCE SCORE</Text>
        <Text style={styles.caption}>Based on volume, intensity, and progression.</Text>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  card: {
    width: CARD_SIZE,
    height: CARD_SIZE,
    alignSelf: 'center',
    backgroundColor: '#0B1C17',
    borderRadius: 24,
    padding: 24,
    justifyContent: 'flex-start',
  },
  label: {
    fontSize: 12,
    color: '#7B8088',
    letterSpacing: 2,
    fontWeight: '600',
  },
  centerBlock: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreCircle: {
    width: 160,
    height: 160,
    borderRadius: 80,
    borderWidth: 2,
    borderColor: '#37B86A',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  scoreText: {
    fontSize: 56,
    color: '#FFFFFF',
    fontWeight: '700',
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: 14,
    color: '#D6D8DD',
    fontWeight: '600',
    letterSpacing: 1,
    marginTop: 4,
  },
  caption: {
    fontSize: 13,
    color: '#7B8088',
    textAlign: 'center',
    lineHeight: 18,
    marginTop: 6,
  },
});

export default Card5StoryMode;
