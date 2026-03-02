import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { PostWorkoutData } from "./types";

interface BodyMeterCardProps {
  data: PostWorkoutData;
}

function BodyMeterCardComponent({
  data,
}: BodyMeterCardProps) {
  const dist = data.muscleDistribution;
  const hasBodyMetrics = dist !== undefined;

  // 🔍 DEBUG: Log when component renders
  React.useEffect(() => {
    console.log('[BodyMeterCard] Rendering with distribution:', dist);
  }, [dist]);

  return (
    <>
      <View>
        <Text style={styles.title}>BODY LOAD DISTRIBUTION</Text>

        {hasBodyMetrics && dist && (
          <>
            <Text style={styles.stat}>Chest: {dist.chest}%</Text>
            <Text style={styles.stat}>Back: {dist.back}%</Text>
            <Text style={styles.stat}>Legs: {dist.legs}%</Text>
          </>
        )}

        {!hasBodyMetrics && (
          <Text style={styles.statPlaceholder}>No muscle data available</Text>
        )}
      </View>

      {hasBodyMetrics && (
        <View style={styles.imagePlaceholder}>
          <Text style={styles.imagePlaceholderText}>Body Diagram</Text>
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  title: {
    color: "#F59E0B",  // Bright orange for visibility
    fontSize: 20,
    fontWeight: "800",
    marginBottom: 16,
    textTransform: "uppercase",
  },
  stat: {
    color: "#9CA3AF",
    fontSize: 16,
    marginBottom: 6,
  },
  statPlaceholder: {
    color: "#6B7280",
    fontSize: 16,
    fontStyle: "italic",
    marginTop: 12,
  },
  imagePlaceholder: {
    width: 180,
    height: 180,
    alignSelf: "center",
    backgroundColor: "#1F2937",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  imagePlaceholderText: {
    color: "#6B7280",
    fontSize: 14,
    fontWeight: "500",
  },
});

export default React.memo(BodyMeterCardComponent);