import React, { useRef, useState } from "react";
import { View, StyleSheet, Pressable, Text, Alert, ImageBackground } from "react-native";
import ViewShot from "react-native-view-shot";
import { PostWorkoutData } from "./types";
import VolumeComparisonCard from "./VolumeComparisonCard";
import BodyMeterCard from "./BodyMeterCard";
import PRCard from "./PRCard";
import PerformanceScoreCard from "./PerformanceScoreCard";
import SessionSummaryCard from "./SessionSummaryCard";
import { shareImageUri } from "../../services/SocialShareHandler";

interface PostWorkoutCardProps {
  data: PostWorkoutData;
}

function PostWorkoutCardComponent({ data }: PostWorkoutCardProps) {
  const viewShotRef = useRef<ViewShot>(null);
  const [isExporting, setIsExporting] = useState(false);

  // 🔍 DEBUG: Log when component renders
  React.useEffect(() => {
    console.log('✅ NEW CARD SYSTEM ACTIVE - src/components/postWorkout/PostWorkoutCard.tsx');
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
      default:
        return null;
    }
  };

  const handleExport = async () => {
    if (isExporting) return;
    setIsExporting(true);

    try {
      if (!viewShotRef.current) {
        Alert.alert("Error", "Card is not ready. Try again.");
        return;
      }

      const uri = await viewShotRef.current.capture?.();

      if (!uri) {
        Alert.alert("Error", "Failed to capture card image.");
        return;
      }

      await shareImageUri(uri);
      Alert.alert("Success", "Card shared successfully!");
    } catch (error) {
      const err = error as any;
      Alert.alert(
        "Export Failed",
        err?.message || "Could not export card. Try again."
      );
      console.error("Export error:", error);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <View style={styles.container}>
      <ViewShot
        ref={viewShotRef}
        style={styles.card}
        options={{
          format: "png",
          quality: 0.95,
        }}
      >
        {data.cardBackgroundImage ? (
          <ImageBackground
            source={data.cardBackgroundImage}
            style={styles.backgroundImage}
            imageStyle={styles.backgroundImageStyle}
            resizeMode="cover"
          >
            <View style={styles.backgroundOverlay}>
              <View style={styles.cardContent}>{renderCard()}</View>
            </View>
          </ImageBackground>
        ) : (
          <View style={styles.cardContent}>{renderCard()}</View>
        )}
      </ViewShot>

      <Pressable
        style={[styles.exportButton, isExporting && styles.exportButtonDisabled]}
        onPress={handleExport}
        disabled={isExporting}
      >
        <Text style={styles.exportButtonText}>
          {isExporting ? "Exporting..." : "📤 Export"}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    gap: 12,
  },
  card: {
    width: "100%",
    aspectRatio: 1,
    backgroundColor: "#0F1115",
    borderRadius: 28,
    padding: 24,
    justifyContent: "space-between",
  },
  cardContent: {
    flex: 1,
    justifyContent: "space-between",
  },
  backgroundImage: {
    flex: 1,
  },
  backgroundImageStyle: {
    borderRadius: 24,
    opacity: 0.35,
  },
  backgroundOverlay: {
    flex: 1,
    backgroundColor: "rgba(5, 8, 16, 0.76)",
    borderRadius: 24,
    padding: 4,
  },
  exportButton: {
    backgroundColor: "#6AF3FF",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  exportButtonDisabled: {
    backgroundColor: "#4A7C8F",
    opacity: 0.6,
  },
  exportButtonText: {
    color: "#000",
    fontWeight: "700",
    fontSize: 16,
  },
});

export default React.memo(PostWorkoutCardComponent);
