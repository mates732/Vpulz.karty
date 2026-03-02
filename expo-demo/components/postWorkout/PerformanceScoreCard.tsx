import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { PostWorkoutData } from "./types";

interface PerformanceScoreCardProps {
  data: PostWorkoutData;
}

function PerformanceScoreCardComponent({
  data,
}: PerformanceScoreCardProps) {
  const score = data.performanceScore || 0;

  const getScoreGrade = () => {
    if (score >= 90) return { grade: 'S', label: 'LEGENDARY', colors: ['#FBBF24', '#F59E0B'] };
    if (score >= 80) return { grade: 'A', label: 'EXCELLENT', colors: ['#10B981', '#059669'] };
    if (score >= 70) return { grade: 'B', label: 'GREAT', colors: ['#3B82F6', '#2563EB'] };
    if (score >= 60) return { grade: 'C', label: 'GOOD', colors: ['#8B5CF6', '#7C3AED'] };
    return { grade: 'D', label: 'KEEP PUSHING', colors: ['#EF4444', '#DC2626'] };
  };

  const { grade, label, colors } = getScoreGrade();

  // Calculate circle progress
  const circumference = 2 * Math.PI * 70;
  const progress = (score / 100) * circumference;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerLabel}>PERFORMANCE SCORE</Text>
        <Text style={styles.date}>{data.date}</Text>
      </View>

      {/* Score Circle */}
      <View style={styles.circleContainer}>
        <LinearGradient
          colors={colors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.circleGradient}
        >
          <View style={styles.circleInner}>
            <Text style={styles.scoreNumber}>{score}</Text>
            <Text style={styles.scoreLabel}>/100</Text>
          </View>
        </LinearGradient>
      </View>

      {/* Grade Badge */}
      <View style={styles.gradeSection}>
        <LinearGradient
          colors={[...colors, colors[0]]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.gradeBadge}
        >
          <Text style={styles.gradeText}>GRADE {grade}</Text>
        </LinearGradient>
        <Text style={styles.gradeLabel}>{label}</Text>
      </View>

      {/* Stats Grid */}
      <View style={styles.statsGrid}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{data.totalVolume.toLocaleString()}</Text>
          <Text style={styles.statLabel}>Volume</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{data.duration}m</Text>
          <Text style={styles.statLabel}>Duration</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{data.totalSets}</Text>
          <Text style={styles.statLabel}>Sets</Text>
        </View>
      </View>

      {/* Motivational Text */}
      <View style={styles.motivationSection}>
        <Text style={styles.motivationText}>
          {score >= 80 ? '🔥 ON FIRE! Keep crushing it!' : '💪 Push harder next time!'}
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
    color: '#10B981',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  date: {
    color: '#6B7280',
    fontSize: 11,
    fontWeight: '600',
  },
  circleContainer: {
    alignItems: 'center',
    marginVertical: 16,
  },
  circleGradient: {
    width: 160,
    height: 160,
    borderRadius: 80,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 4,
  },
  circleInner: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#0F1115',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scoreNumber: {
    color: '#FFFFFF',
    fontSize: 56,
    fontWeight: '900',
    letterSpacing: -2,
  },
  scoreLabel: {
    color: '#6B7280',
    fontSize: 14,
    fontWeight: '700',
  },
  gradeSection: {
    alignItems: 'center',
    marginVertical: 8,
  },
  gradeBadge: {
    paddingVertical: 8,
    paddingHorizontal: 24,
    borderRadius: 20,
  },
  gradeText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 2,
  },
  gradeLabel: {
    color: '#9CA3AF',
    fontSize: 11,
    fontWeight: '600',
    marginTop: 6,
    letterSpacing: 1,
  },
  statsGrid: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 12,
    marginVertical: 8,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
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
  motivationSection: {
    alignItems: 'center',
    marginVertical: 4,
  },
  motivationText: {
    color: '#D1D5DB',
    fontSize: 12,
    fontWeight: '600',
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

export default React.memo(PerformanceScoreCardComponent);