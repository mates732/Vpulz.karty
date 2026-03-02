import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { PostWorkoutData } from "./types";

interface BodyMeterCardProps {
  data: PostWorkoutData;
}

function BodyMeterCardComponent({
  data,
}: BodyMeterCardProps) {
  const dist = data.muscleDistribution;
  const hasBodyMetrics = dist !== undefined;

  const getMuscleColor = (percentage: number) => {
    if (percentage > 40) return ['#EF4444', '#DC2626'];
    if (percentage > 25) return ['#F59E0B', '#D97706'];
    return ['#3B82F6', '#2563EB'];
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerLabel}>MUSCLE DISTRIBUTION</Text>
        <Text style={styles.date}>{data.date}</Text>
      </View>

      {hasBodyMetrics && dist ? (
        <>
          {/* Body Diagram Placeholder */}
          <View style={styles.bodySection}>
            <View style={styles.bodyOutline}>
              <Text style={styles.bodyEmoji}>💪</Text>
            </View>
          </View>

          {/* Muscle Breakdown */}
          <View style={styles.muscleList}>
            {/* Chest */}
            <View style={styles.muscleItem}>
              <View style={styles.muscleHeader}>
                <Text style={styles.muscleName}>CHEST</Text>
                <Text style={styles.musclePercent}>{dist.chest}%</Text>
              </View>
              <View style={styles.barContainer}>
                <LinearGradient
                  colors={getMuscleColor(dist.chest)}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={[styles.bar, { width: `${dist.chest}%` }]}
                />
              </View>
            </View>

            {/* Back */}
            <View style={styles.muscleItem}>
              <View style={styles.muscleHeader}>
                <Text style={styles.muscleName}>BACK</Text>
                <Text style={styles.musclePercent}>{dist.back}%</Text>
              </View>
              <View style={styles.barContainer}>
                <LinearGradient
                  colors={getMuscleColor(dist.back)}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={[styles.bar, { width: `${dist.back}%` }]}
                />
              </View>
            </View>

            {/* Legs */}
            <View style={styles.muscleItem}>
              <View style={styles.muscleHeader}>
                <Text style={styles.muscleName}>LEGS</Text>
                <Text style={styles.musclePercent}>{dist.legs}%</Text>
              </View>
              <View style={styles.barContainer}>
                <LinearGradient
                  colors={getMuscleColor(dist.legs)}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={[styles.bar, { width: `${dist.legs}%` }]}
                />
              </View>
            </View>
          </View>

          {/* Stats Footer */}
          <View style={styles.footer}>
            <View style={styles.footerStat}>
              <Text style={styles.footerValue}>{data.totalVolume.toLocaleString()}</Text>
              <Text style={styles.footerLabel}>Total Volume</Text>
            </View>
            <View style={styles.footerStat}>
              <Text style={styles.footerValue}>{data.totalSets}</Text>
              <Text style={styles.footerLabel}>Sets</Text>
            </View>
          </View>
        </>
      ) : (
        <View style={styles.noDataContainer}>
          <Text style={styles.noDataText}>No muscle data available</Text>
        </View>
      )}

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
    color: '#F59E0B',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  date: {
    color: '#6B7280',
    fontSize: 11,
    fontWeight: '600',
  },
  bodySection: {
    alignItems: 'center',
    marginVertical: 12,
  },
  bodyOutline: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(245, 158, 11, 0.1)',
    borderWidth: 2,
    borderColor: 'rgba(245, 158, 11, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bodyEmoji: {
    fontSize: 48,
  },
  muscleList: {
    marginVertical: 8,
  },
  muscleItem: {
    marginBottom: 12,
  },
  muscleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  muscleName: {
    color: '#D1D5DB',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1,
  },
  musclePercent: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
  barContainer: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  bar: {
    height: '100%',
    borderRadius: 4,
  },
  footer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 12,
    marginTop: 8,
  },
  footerStat: {
    flex: 1,
    alignItems: 'center',
  },
  footerValue: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  footerLabel: {
    color: '#6B7280',
    fontSize: 10,
    fontWeight: '600',
    marginTop: 4,
  },
  noDataContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noDataText: {
    color: '#6B7280',
    fontSize: 14,
    fontStyle: 'italic',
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

export default React.memo(BodyMeterCardComponent);