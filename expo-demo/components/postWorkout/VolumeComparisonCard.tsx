import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { PostWorkoutData } from "./types";

interface VolumeComparisonCardProps {
  data: PostWorkoutData;
}

function VolumeComparisonCardComponent({
  data,
}: VolumeComparisonCardProps) {
  const getComparisonEmoji = (label: string) => {
    const emojiMap: Record<string, string> = {
      'motorcycle': '🏍️',
      'grand piano': '🎹',
      'small car': '🚗',
      'gorilla': '🦍',
      'rhinoceros': '🦏',
      'elephant': '🐘',
    };
    return emojiMap[label] || '💪';
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.label}>TOTAL VOLUME LIFTED</Text>
        <Text style={styles.date}>{data.date}</Text>
      </View>

      {/* Main Volume Display */}
      <View style={styles.volumeSection}>
        <LinearGradient
          colors={['#6366F1', '#8B5CF6', '#D946EF']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.volumeGradient}
        >
          <Text style={styles.bigNumber}>{data.totalVolume.toLocaleString()}</Text>
          <Text style={styles.unit}>KG</Text>
        </LinearGradient>
      </View>

      {/* Comparison */}
      {data.comparisonLabel && (
        <View style={styles.comparisonSection}>
          <Text style={styles.comparisonEmoji}>
            {getComparisonEmoji(data.comparisonLabel)}
          </Text>
          <Text style={styles.comparisonText}>
            That's like lifting a {data.comparisonLabel}!
          </Text>
        </View>
      )}

      {/* Stats Footer */}
      <View style={styles.footer}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{data.totalSets}</Text>
          <Text style={styles.statLabel}>Sets</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.stat}>
          <Text style={styles.statValue}>{data.duration}min</Text>
          <Text style={styles.statLabel}>Time</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.stat}>
          <Text style={styles.statValue}>{Math.round(data.avgWeight)}kg</Text>
          <Text style={styles.statLabel}>Avg</Text>
        </View>
      </View>

      {/* Branding */}
      <View style={styles.branding}>
        <Text style={styles.brandText}>VPULZ</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    color: '#6366F1',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  date: {
    color: '#6B7280',
    fontSize: 11,
    fontWeight: '600',
  },
  volumeSection: {
    marginVertical: 8,
  },
  volumeGradient: {
    paddingVertical: 24,
    paddingHorizontal: 20,
    borderRadius: 20,
    alignItems: 'center',
  },
  bigNumber: {
    color: '#FFFFFF',
    fontSize: 64,
    fontWeight: '900',
    letterSpacing: -2,
  },
  unit: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 3,
    marginTop: 4,
  },
  comparisonSection: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(99, 102, 241, 0.1)',
    padding: 12,
    borderRadius: 12,
    marginVertical: 4,
  },
  comparisonEmoji: {
    fontSize: 32,
    marginRight: 12,
  },
  comparisonText: {
    color: '#D1D5DB',
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 16,
    marginTop: 4,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
  },
  statLabel: {
    color: '#9CA3AF',
    fontSize: 11,
    fontWeight: '600',
    marginTop: 4,
    letterSpacing: 1,
  },
  divider: {
    width: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginHorizontal: 8,
  },
  branding: {
    alignItems: 'center',
    paddingTop: 8,
    minHeight: 24,
  },
  brandText: {
    color: 'rgba(255, 255, 255, 0.3)',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2,
  },
});

export default React.memo(VolumeComparisonCardComponent);