import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
} from "react-native";

const { width } = Dimensions.get("window");

export interface SessionSummaryData {
  durationMinutes: number;
  totalVolume: number;
  totalSets: number;
  exercisesCount: number;
  topSetExercise: string;
  topSetWeight: number;
  prExercise?: string;
  oldWeight?: number;
  newWeight?: number;
}

interface Props {
  data: SessionSummaryData;
}

export const SessionSummaryCard: React.FC<Props> = ({ data }) => {
  const prPercentage =
    data.oldWeight && data.newWeight && data.oldWeight > 0
      ? Math.round(
          ((data.newWeight - data.oldWeight) / data.oldWeight) * 100
        )
      : null;

  return (
    <View style={styles.card}>
        {/* HEADER */}
        <Text style={styles.sessionLabel}>VPULZ SESSION</Text>

        {/* MAIN METRIC */}
        <Text style={styles.duration}>
          {data.durationMinutes} MIN
        </Text>
        <Text style={styles.subtitle}>
          Total Training Time
        </Text>

        {/* STATS GRID */}
        <View style={styles.grid}>
          <View style={styles.cell}>
            <Text style={styles.label}>TOTAL VOLUME</Text>
            <Text style={styles.value}>
              {data.totalVolume.toLocaleString()} kg
            </Text>
          </View>

          <View style={styles.cell}>
            <Text style={styles.label}>SETS</Text>
            <Text style={styles.value}>
              {data.totalSets}
            </Text>
          </View>

          <View style={styles.cell}>
            <Text style={styles.label}>EXERCISES</Text>
            <Text style={styles.value}>
              {data.exercisesCount}
            </Text>
          </View>

          <View style={styles.cell}>
            <Text style={styles.label}>TOP SET</Text>
            <Text style={styles.value}>
              {data.topSetExercise} — {data.topSetWeight} kg
            </Text>
          </View>
        </View>

        {/* PR SECTION */}
        {data.prExercise && prPercentage !== null && (
          <View style={styles.prSection}>
            <Text style={styles.prTitle}>
              {data.prExercise}
            </Text>
            <Text style={styles.prValue}>
              {data.oldWeight} kg → {data.newWeight} kg
            </Text>
            <Text style={styles.prPercent}>
              +{prPercentage}%
            </Text>
          </View>
        )}

        {/* FOOTER */}
        <Text style={styles.footerText}>
          Train With Data.
        </Text>
        <Text style={styles.brand}>
          VPULZ
        </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: width * 0.9,
    height: width * 0.9,
    borderRadius: 24,
    padding: 24,
    backgroundColor: "#0f2417",
    borderWidth: 1,
    borderColor: "rgba(111, 255, 187, 0.18)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.3,
    shadowRadius: 18,
    elevation: 8,
    justifyContent: "space-between",
  },

  sessionLabel: {
    color: "#9fe0b8",
    fontSize: 12,
    letterSpacing: 2,
    alignSelf: "center",
  },

  duration: {
    color: "#e8fff1",
    fontSize: 48,
    fontWeight: "700",
    alignSelf: "center",
  },

  subtitle: {
    color: "#a5cfb1",
    fontSize: 14,
    alignSelf: "center",
    marginBottom: 16,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  cell: {
    width: "48%",
    marginBottom: 20,
  },

  label: {
    color: "#8ab59a",
    fontSize: 11,
    marginBottom: 4,
  },

  value: {
    color: "#e8fff1",
    fontSize: 18,
    fontWeight: "600",
  },

  prSection: {
    alignItems: "center",
    marginTop: 10,
  },

  prTitle: {
    color: "#e8fff1",
    fontSize: 16,
    fontWeight: "600",
  },

  prValue: {
    color: "#e8fff1",
    fontSize: 18,
    marginTop: 4,
  },

  prPercent: {
    color: "#4ade80",
    fontSize: 18,
    fontWeight: "700",
    marginTop: 4,
  },

  footerText: {
    color: "#7ca588",
    fontSize: 12,
    alignSelf: "center",
  },

  brand: {
    color: "#e8fff1",
    fontSize: 16,
    fontWeight: "700",
    alignSelf: "center",
    marginTop: 4,
  },
});

export default SessionSummaryCard;