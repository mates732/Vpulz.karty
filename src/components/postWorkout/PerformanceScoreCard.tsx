import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { PostWorkoutData } from "./types";

interface PerformanceScoreCardProps {
  data: PostWorkoutData;
}

function PerformanceScoreCardComponent({
  data,
}: PerformanceScoreCardProps) {
  const score = data.performanceScore || 0;

  // 🔍 DEBUG: Log when component renders
  React.useEffect(() => {
    console.log('[PerformanceScoreCard] Rendering with score:', score);
  }, [score]);

  const getColor = () => {
    if (score > 85) return "#22C55E";
    if (score > 60) return "#FACC15";
    return "#EF4444";
  };

  return (
    <View>
      <Text style={styles.label}>PERFORMANCE SCORE</Text>
      <Text style={[styles.score, { color: getColor() }]}>
        {score}/100
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    color: "#6B7280",
    fontSize: 12,
    letterSpacing: 2,
  },
  score: {
    fontSize: 56,
    fontWeight: "800",
    marginTop: 20,
  },
});

export default React.memo(PerformanceScoreCardComponent);