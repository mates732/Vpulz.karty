import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { PostWorkoutData } from "./types";

interface SessionSummaryCardProps {
  data: PostWorkoutData;
}

function SessionSummaryCardComponent({
  data,
}: SessionSummaryCardProps) {
  return (
    <View style={styles.container}>
      {/* Hero Section */}
      <View style={styles.heroSection}>
        <Text style={styles.completedLabel}>WORKOUT COMPLETED</Text>
        <Text style={styles.workoutName}>{data.workoutName}</Text>
        <Text style={styles.date}>{data.date}</Text>
      </View>

      {/* Main Stats Grid */}
      <View style={styles.statsGrid}>
        {/* Duration Card */}
        <View style={styles.statCard}>
          <LinearGradient
            colors={['rgba(99, 102, 241, 0.2)', 'rgba(139, 92, 246, 0.2)']}
            style={styles.statGradient}
          >
            <Text style={styles.statIcon}>⏱️</Text>
            <Text style={styles.statValue}>{data.duration}</Text>
            <Text style={styles.statUnit}>minutes</Text>
          </LinearGradient>
        </View>

        {/* Volume Card */}
        <View style={styles.statCard}>
          <LinearGradient
            colors={['rgba(16, 185, 129, 0.2)', 'rgba(5, 150, 105, 0.2)']}
            style={styles.statGradient}
          >
            <Text style={styles.statIcon}>💪</Text>
            <Text style={styles.statValue}>{data.totalVolume.toLocaleString()}</Text>
            <Text style={styles.statUnit}>kg lifted</Text>
          </LinearGradient>
        </View>
      </View>

      {/* Secondary Stats */}
      <View style={styles.secondaryStats}>
        <View style={styles.secondaryStat}>
          <Text style={styles.secondaryValue}>{data.totalSets}</Text>
          <Text style={styles.secondaryLabel}>Total Sets</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.secondaryStat}>
          <Text style={styles.secondaryValue}>{Math.round(data.avgWeight)}</Text>
          <Text style={styles.secondaryLabel}>Avg Weight (kg)</Text>
        </View>
      </View>

      {/* Motivational Banner */}
      <View style={styles.motivationBanner}>
        <LinearGradient
          colors={['#6366F1', '#8B5CF6']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.motivationGradient}
        >
          <Text style={styles.motivationText}>
            🔥 Another day, another win! 🔥
          </Text>
        </LinearGradient>
      </View>

      {/* Branding */}
      <View style={styles.branding}>
        <Text style={styles.brandText}>VPULZ</Text>
        <Text style={styles.brandTagline}>Track • Analyze • Dominate</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
  },
  heroSection: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  completedLabel: {
    color: '#10B981',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2,
    marginBottom: 8,
  },
  workoutName: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: 4,
  },
  date: {
    color: '#6B7280',
    fontSize: 12,
    fontWeight: '600',
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginVertical: 12,
  },
  statCard: {
    flex: 1,
  },
  statGradient: {
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  statIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  statValue: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: -1,
  },
  statUnit: {
    color: '#9CA3AF',
    fontSize: 10,
    fontWeight: '600',
    marginTop: 4,
  },
  secondaryStats: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
  },
  secondaryStat: {
    flex: 1,
    alignItems: 'center',
  },
  secondaryValue: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
  },
  secondaryLabel: {
    color: '#9CA3AF',
    fontSize: 10,
    fontWeight: '600',
    marginTop: 4,
    textAlign: 'center',
  },
  divider: {
    width: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginHorizontal: 8,
  },
  motivationBanner: {
    marginVertical: 8,
  },
  motivationGradient: {
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  motivationText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  branding: {
    alignItems: 'center',
    paddingTop: 8,
    minHeight: 32,
  },
  brandText: {
    color: 'rgba(255, 255, 255, 0.4)',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 3,
  },
  brandTagline: {
    color: 'rgba(255, 255, 255, 0.2)',
    fontSize: 8,
    fontWeight: '600',
    marginTop: 2,
    letterSpacing: 1,
  },
});

export default React.memo(SessionSummaryCardComponent);