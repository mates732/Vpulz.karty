import { generateCardSet } from "./generateCardSet";
import type { CardSetGenerationInput, WorkoutSessionInput } from "./types";

export function buildFirstSetPresetInput(dateISO = new Date().toISOString()): CardSetGenerationInput {
  const session: WorkoutSessionInput = {
    workoutName: "Leg Day A",
    startedAtISO: dateISO,
    durationMinutes: 75,
    exercises: [
      {
        name: "Back Squat",
        sets: [
          { reps: 10, weightKg: 90 },
          { reps: 8, weightKg: 110 },
          { reps: 6, weightKg: 130 },
          { reps: 4, weightKg: 150 },
        ],
      },
      {
        name: "Leg Press",
        sets: [
          { reps: 12, weightKg: 180 },
          { reps: 12, weightKg: 190 },
          { reps: 10, weightKg: 200 },
        ],
      },
      {
        name: "Romanian Deadlift",
        sets: [
          { reps: 10, weightKg: 90 },
          { reps: 8, weightKg: 100 },
          { reps: 8, weightKg: 110 },
        ],
      },
      {
        name: "Walking Lunge",
        sets: [
          { reps: 12, weightKg: 30 },
          { reps: 12, weightKg: 30 },
          { reps: 10, weightKg: 35 },
        ],
      },
      {
        name: "Leg Extension",
        sets: [
          { reps: 15, weightKg: 55 },
          { reps: 12, weightKg: 60 },
          { reps: 12, weightKg: 60 },
        ],
      },
      {
        name: "Hamstring Curl",
        sets: [
          { reps: 15, weightKg: 45 },
          { reps: 12, weightKg: 50 },
        ],
      },
    ],
  };

  return {
    session,
    preferredWorkoutType: "legs",
  };
}

export function generateFirstCardSet(dateISO?: string) {
  return generateCardSet(buildFirstSetPresetInput(dateISO));
}
