import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { PostWorkoutData } from "./types";

interface PRCardProps {
  data: PostWorkoutData;
}

function PRCardComponent({ data }: PRCardProps) {
  return (
    <View style={styles.container}>
      {/* Trophy Animation Area */}
      <View style={styles.trophySection}>
        <LinearGradient
          colors={['#FBBF24', '#F59E0B', '#D97706']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.trophyCircle}
        >
          <Text style={styles.trophyEmoji}>🏆</Text>
        </LinearGradient>
      </View>

      {/* PR Badge */}
      <View style={styles.badge}>
        <Text style={styles.badgeText}>NEW PERSONAL RECORD</Text>
      </View>

      {/* Exercise Name */}
      {data.prExercise && (
        <View style={styles.exerciseSection}>
          <Text style={styles.exercise}>{data.prExercise}</Text>
        </View>
      )}

      {/* Weight Display */}
      <View style={styles.weightSection}>
        <LinearGradient
          colors={['rgba(251, 191, 36, 0.2)', 'rgba(217, 119, 6, 0.2)']}
          style={styles.weightBox}
        >
          <Text style={styles.weight}>{data.prWeight}</Text>
          <Text style={styles.weightUnit}>KG</Text>
          <Text style={styles.reps}>× {data.prReps} reps</Text>
        </LinearGradient>
      </View>

      {/* Motivational Message */}
      <View style={styles.messageSection}>
        <Text style={styles.message}>BEAST MODE ACTIVATED! 🔥</Text>
      </View>

      {/* Footer Stats */}
      <View style={styles.footer}>
        <View style={styles.footerStat}>
          <Text style={styles.footerLabel}>Workout</Text>
          <Text style={styles.footerValue}>{data.workoutName}</Text>
        </View>
        <View style={styles.footerStat}>
          <Text style={styles.footerLabel}>Date</Text>
          <Text style={styles.footerValue}>{data.date}</Text>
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
  trophySection: {
    alignItems: 'center',
    marginTop: 8,
  },
  trophyCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  trophyEmoji: {
    fontSize: 40,
  },
  badge: {
    backgroundColor: 'rgba(251, 191, 36, 0.15)',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    alignSelf: 'center',
    marginTop: 16,
    borderWidth: 1,
    borderColor: 'rgba(251, 191, 36, 0.3)',
  },
  badgeText: {
    color: '#FBBF24',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  exerciseSection: {
    marginTop: 20,
  },
  exercise: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
    textAlign: 'center',
    lineHeight: 32,
  },
  weightSection: {
    marginTop: 20,
  },
  weightBox: {
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(251, 191, 36, 0.2)',
  },
  weight: {
    color: '#FBBF24',
    fontSize: 48,
    fontWeight: '900',
    letterSpacing: -1,
  },
  weightUnit: {
    color: 'rgba(251, 191, 36, 0.7)',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 2,
    marginTop: 4,
  },
  reps: {
    color: '#D1D5DB',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 8,
  },
  messageSection: {
    marginTop: 16,
  },
  message: {
    color: '#F59E0B',
    fontSize: 12,
    fontWeight: '800',
    textAlign: 'center',
    letterSpacing: 1,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  footerStat: {
    flex: 1,
  },
  footerLabel: {
    color: '#6B7280',
    fontSize: 10,
    fontWeight: '600',
    marginBottom: 4,
  },
  footerValue: {
    color: '#D1D5DB',
    fontSize: 12,
    fontWeight: '700',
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

export default React.memo(PRCardComponent);