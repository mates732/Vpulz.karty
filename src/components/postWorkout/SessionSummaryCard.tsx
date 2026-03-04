import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { PostWorkoutData } from "./types";

interface SessionSummaryCardProps {
  data: PostWorkoutData;
}

function SessionSummaryCardComponent({
  data,
}: SessionSummaryCardProps) {
  const highlightIntensity = Math.max(0.2, Math.min(1, data.highlightedMuscleIntensity ?? 0.78));
  const highlightWidth = `${Math.round(highlightIntensity * 100)}%`;
  const topSetLabel =
    data.topSetExercise && data.topSetWeightKg
      ? `${data.topSetExercise} - ${data.topSetWeightKg} kg`
      : "N/A";
  const sessionLabel = data.sessionLabel ?? "VPULZ SESSION";
  const focusMuscle = data.highlightedMuscle ?? "Primary Muscle";

  return (
    <View style={styles.container}>
      <Text style={styles.sessionLabel}>{sessionLabel}</Text>
      <Text style={styles.duration}>{data.duration} MIN</Text>
      <Text style={styles.durationSub}>Total Training Time</Text>

      <View style={styles.grid}>
        <View style={styles.gridCell}>
          <Text style={styles.cellLabel}>TOTAL VOLUME</Text>
          <Text style={styles.cellValue}>{data.totalVolume.toLocaleString("cs-CZ")} kg</Text>
        </View>
        <View style={styles.gridCell}>
          <Text style={styles.cellLabel}>SETS</Text>
          <Text style={styles.cellValue}>{data.totalSets}</Text>
        </View>
        <View style={styles.gridCell}>
          <Text style={styles.cellLabel}>EXERCISES</Text>
          <Text style={styles.cellValue}>{Math.max(1, Math.round(data.totalSets / 3))}</Text>
        </View>
        <View style={styles.gridCell}>
          <Text style={styles.cellLabel}>TOP SET</Text>
          <Text style={styles.cellValueSmall}>{topSetLabel}</Text>
        </View>
      </View>

      <View style={styles.highlightWrap}>
        <Text style={styles.highlightMuscle}>{focusMuscle}</Text>
        {data.topSetWeightKg ? (
          <Text style={styles.highlightWeight}>{data.topSetWeightKg} kg</Text>
        ) : null}
      </View>

      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: highlightWidth }]} />
      </View>

      <Text style={styles.footer}>Train With Data.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  sessionLabel: {
    color: "#9CA3AF",
    fontSize: 12,
    letterSpacing: 1.4,
    textTransform: "uppercase",
    textAlign: "center",
  },
  duration: {
    marginTop: 10,
    color: "#FFFFFF",
    fontSize: 54,
    fontWeight: "800",
    textAlign: "center",
  },
  durationSub: {
    marginTop: -2,
    color: "#FF5B5B",
    fontSize: 18,
    textAlign: "center",
  },
  grid: {
    marginTop: 22,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
    borderRadius: 6,
    flexDirection: "row",
    flexWrap: "wrap",
    overflow: "hidden",
  },
  gridCell: {
    width: "50%",
    minHeight: 72,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    justifyContent: "center",
  },
  cellLabel: {
    color: "#A1A1AA",
    fontSize: 11,
    letterSpacing: 1.1,
    marginBottom: 6,
  },
  cellValue: {
    color: "#FFFFFF",
    fontSize: 30,
    lineHeight: 32,
    fontWeight: "700",
  },
  cellValueSmall: {
    color: "#FFFFFF",
    fontSize: 22,
    lineHeight: 24,
    fontWeight: "600",
  },
  highlightWrap: {
    marginTop: 18,
    alignItems: "center",
  },
  highlightMuscle: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "700",
    textTransform: "capitalize",
  },
  highlightWeight: {
    color: "#FFFFFF",
    fontSize: 40,
    fontWeight: "800",
    marginTop: -2,
  },
  progressTrack: {
    marginTop: 10,
    height: 14,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.16)",
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 999,
    backgroundColor: "#FF4040",
  },
  footer: {
    marginTop: 14,
    color: "#D1D5DB",
    fontSize: 22,
    textAlign: "center",
  },
});

export default React.memo(SessionSummaryCardComponent);