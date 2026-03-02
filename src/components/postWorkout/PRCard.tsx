import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { PostWorkoutData } from "./types";

interface PRCardProps {
  data: PostWorkoutData;
}

function PRCardComponent({ data }: PRCardProps) {
  // 🔍 DEBUG: Log when component renders
  React.useEffect(() => {
    console.log('[PRCard] Rendering PR:', data.prExercise);
  }, [data.prExercise]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏆 NEW PERSONAL RECORD</Text>

      {data.prExercise && (
        <>
          <Text style={styles.exercise}>{data.prExercise}</Text>
          <Text style={styles.weight}>
            {data.prWeight} kg x {data.prReps}
          </Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "rgba(34, 211, 238, 0.1)",
    padding: 16,
    borderRadius: 12,
  },
  title: {
    color: "#22D3EE",
    fontSize: 18,
    fontWeight: "800",
    letterSpacing: 2,
  },
  exercise: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "700",
    marginTop: 20,
  },
  weight: {
    color: "#9CA3AF",
    fontSize: 18,
    marginTop: 10,
  },
});

export default React.memo(PRCardComponent);