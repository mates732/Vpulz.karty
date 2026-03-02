import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { PostWorkoutData } from "./types";

interface IntensityStatsCardProps {
  data: PostWorkoutData;
}

function IntensityStatsCardComponent({
  data,
}: IntensityStatsCardProps) {
  const intensity = data.intensity || 0;
  const volumeGain = data.volumeGain || 0;

  const getIntensityLevel = () => {
    if (intensity > 250) return { level: 'ULTIMATE', emoji: '⚡', colors: ['#FF006E', '#FB5607'] as const };
    if (intensity > 200) return { level: 'EXTREME', emoji: '🔥', colors: ['#FB5607', '#FFBE0B'] as const };
    if (intensity > 150) return { level: 'INTENSE', emoji: '💥', colors: ['#FFBE0B', '#8338EC'] as const };
    return { level: 'SOLID', emoji: '💪', colors: ['#3A86FF', '#8338EC'] as const };
  };

  const { level, emoji, colors } = getIntensityLevel();

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerLabel}>WORKOUT INTENSITY</Text>
        <Text style={styles.date}>{data.date}</Text>
      </View>

      {/* Intensity Display */}
      <View style={styles.intensitySection}>
        <LinearGradient
          colors={colors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.intensityBox}
        >
          <Text style={styles.intensityEmoji}>{emoji}</Text>
          <Text style={styles.intensityNumber}>{Math.round(intensity)}</Text>
          <Text style={styles.intensityUnit}>kg/min</Text>
        </LinearGradient>
      </View>

      {/* Level Badge */}
      <View style={styles.levelSection}>
        <LinearGradient
          colors={colors as any}
          style={styles.levelBadge}
        >
          <Text style={styles.levelText}>{level}</Text>
        </LinearGradient>
      </View>

      {/* Stats Cards */}
      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statIcon}>⚙️</Text>
          <Text style={styles.statValue}>{data.totalVolume.toLocaleString()}</Text>
          <Text style={styles.statLabel}>Total kg</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statIcon}>⏰</Text>
          <Text style={styles.statValue}>{data.duration}</Text>
          <Text style={styles.statLabel}>Minutes</Text>
        </View>
      </View>

      {/* Volume Gain */}
      {volumeGain !== 0 && (
        <View style={[styles.gainSection, volumeGain > 0 ? styles.gainPositive : styles.gainNegative]}>
          <Text style={styles.gainText}>
            {volumeGain > 0 ? '📈' : '📉'} {Math.abs(volumeGain)}kg vs last workout
          </Text>
        </View>
      )}

      {/* Motivation */}
      <View style={styles.motivationSection}>
        <Text style={styles.motivationText}>
          {intensity > 200 ? '🚀 BEAST MODE! Keep crushing!' : '💯 Solid workout!'}
        </Text>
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
  headerLabel: {
    color: '#FF006E',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  date: {
    color: '#6B7280',
    fontSize: 11,
    fontWeight: '600',
  },
  intensitySection: {
    marginVertical: 8,
  },
  intensityBox: {
    paddingVertical: 24,
    paddingHorizontal: 20,
    borderRadius: 20,
    alignItems: 'center',
  },
  intensityEmoji: {
    fontSize: 40,
    marginBottom: 8,
  },
  intensityNumber: {
    color: '#FFFFFF',
    fontSize: 48,
    fontWeight: '900',
    letterSpacing: -1,
  },
  intensityUnit: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 14,
    fontWeight: '700',
    marginTop: 4,
  },
  levelSection: {
    alignItems: 'center',
  },
  levelBadge: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  levelText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 2,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginVertical: 8,
  },
  statBox: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  statIcon: {
    fontSize: 24,
    marginBottom: 6,
  },
  statValue: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  statLabel: {
    color: '#6B7280',
    fontSize: 10,
    fontWeight: '600',
    marginTop: 4,
  },
  gainSection: {
    marginVertical: 4,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  gainPositive: {
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
  },
  gainNegative: {
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
  },
  gainText: {
    color: '#D1D5DB',
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  motivationSection: {
    alignItems: 'center',
    marginVertical: 4,
  },
  motivationText: {
    color: '#D1D5DB',
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'center',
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

export default React.memo(IntensityStatsCardComponent);
