import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { PostWorkoutData } from "./types";

interface VolumeComparisonCardProps {
  data: PostWorkoutData;
}

function VolumeComparisonCardComponent({
  data,
}: VolumeComparisonCardProps) {
  // 🔍 DEBUG: Log when component renders
  React.useEffect(() => {
    console.log('[VolumeComparisonCard] Rendering with volume:', data.totalVolume);
  }, [data.totalVolume]);

  return (
    <>
      <View style={styles.debugContainer}>
        <Text style={styles.label}>TOTAL VOLUME</Text>
        <Text style={styles.big}>{data.totalVolume} kg</Text>
        {data.comparisonLabel && (
          <Text style={styles.sub}>
            Equivalent to lifting a {data.comparisonLabel}
          </Text>
        )}
      </View>

      {data.comparisonImage && (
        <Image
          source={data.comparisonImage}
          style={styles.image}
          resizeMode="contain"
        />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  debugContainer: {
    // 🔍 TEMPORARY DEBUG: Red background to verify rendering
    backgroundColor: "rgba(255, 0, 0, 0.1)",
    padding: 8,
    borderRadius: 8,
  },
  label: {
    color: "#10B981",  // Bright green for visibility
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: 2,
  },
  big: {
    color: "#FFFFFF",
    fontSize: 48,  // Larger for better visibility
    fontWeight: "800",
    marginTop: 12,
  },
  sub: {
    color: "#9CA3AF",
    marginTop: 12,
    fontSize: 16,
  },
  image: {
    width: 160,
    height: 160,
    alignSelf: "flex-end",
  },
});

export default React.memo(VolumeComparisonCardComponent);