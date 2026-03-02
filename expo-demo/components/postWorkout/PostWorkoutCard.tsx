import React from "react";
import { View, StyleSheet } from "react-native";
import { PostWorkoutData } from "./types";
import VolumeComparisonCard from "./VolumeComparisonCard";
import BodyMeterCard from "./BodyMeterCard";
import PRCard from "./PRCard";
import PerformanceScoreCard from "./PerformanceScoreCard";
import SessionSummaryCard from "./SessionSummaryCard";
import IntensityStatsCard from "./IntensityStatsCard";

interface PostWorkoutCardProps {
  data: PostWorkoutData;
}

function PostWorkoutCardComponent({ data }: PostWorkoutCardProps) {
  // 🔍 DEBUG: Log when component renders
  React.useEffect(() => {
    console.log('✅ NEW CARD SYSTEM ACTIVE - expo-demo/components/postWorkout/PostWorkoutCard.tsx');
    console.log('[PostWorkoutCard] Mounted with type:', data.type);
    console.log('[PostWorkoutCard] Data:', JSON.stringify(data, null, 2));
  }, [data]);

  const renderCard = () => {
    switch (data.type) {
      case "volume-comparison":
        return <VolumeComparisonCard data={data} />;
      case "body-meter":
        return <BodyMeterCard data={data} />;
      case "pr":
        return <PRCard data={data} />;
      case "performance-score":
        return <PerformanceScoreCard data={data} />;
      case "session-summary":
        return <SessionSummaryCard data={data} />;
      case "intensity-stats":
        return <IntensityStatsCard data={data} />;
      default:
        return null;
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.cardContent}>{renderCard()}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: "#0F1115",
    padding: 24,
    justifyContent: "space-between",
  },
  cardContent: {
    flex: 1,
    justifyContent: "space-between",
  },
});

export default React.memo(PostWorkoutCardComponent);
