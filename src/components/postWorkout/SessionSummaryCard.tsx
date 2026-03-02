import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { PostWorkoutData } from "./types";

interface SessionSummaryCardProps {
  data: PostWorkoutData;
}

function SessionSummaryCardComponent({
  data,
}: SessionSummaryCardProps) {
  // 🔍 DEBUG: Log when component renders
  React.useEffect(() => {
    console.log('[SessionSummaryCard] Rendering workout:', data.workoutName);
  }, [data.workoutName]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{data.workoutName}</Text>
      <Text style={styles.date}>{data.date}</Text>

      <View style={styles.stats}>
        <Text style={styles.stat}>Duration: {data.duration} min</Text>
        <Text style={styles.stat}>Sets: {data.totalSets}</Text>
        <Text style={styles.stat}>Avg Weight: {data.avgWeight} kg</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "rgba(139, 92, 246, 0.1)",
    padding: 16,
    borderRadius: 12,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "800",
  },
  date: {
    color: "#6B7280",
    marginTop: 4,
  },
  stats: {
    marginTop: 24,
  },
  stat: {
    color: "#9CA3AF",
    fontSize: 16,
    marginBottom: 8,
  },
});

export default React.memo(SessionSummaryCardComponent);