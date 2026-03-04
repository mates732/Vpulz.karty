import type { CardBlueprint, CardBlueprintSlot, WorkoutType } from "./types";

export const CARD_SET_SIZE = 6;

function baseSlots(): CardBlueprintSlot[] {
  return [
    { position: 1, kind: "session-summary", title: "Session Summary" },
  ];
}

const BLUEPRINTS: Record<WorkoutType, CardBlueprint> = {
  push: {
    workoutType: "push",
    slots: baseSlots(),
  },
  pull: {
    workoutType: "pull",
    slots: baseSlots(),
  },
  legs: {
    workoutType: "legs",
    slots: baseSlots(),
  },
  upper: {
    workoutType: "upper",
    slots: baseSlots(),
  },
  "full-body": {
    workoutType: "full-body",
    slots: baseSlots(),
  },
  conditioning: {
    workoutType: "conditioning",
    slots: baseSlots(),
  },
};

export function getBlueprintForWorkoutType(type: WorkoutType): CardBlueprint {
  const blueprint = BLUEPRINTS[type];
  return {
    workoutType: blueprint.workoutType,
    slots: blueprint.slots.map((slot) => ({ ...slot })),
  };
}

export function validateBlueprint(blueprint: CardBlueprint): string[] {
  const errors: string[] = [];

  if (blueprint.slots.length !== CARD_SET_SIZE) {
    errors.push(`Blueprint must contain exactly ${CARD_SET_SIZE} slots.`);
  }

  const first = blueprint.slots.find((slot) => slot.position === 1);
  if (!first || first.kind !== "overview") {
    errors.push("Slot 1 must be an overview card.");
  }

  const last = blueprint.slots.find((slot) => slot.position === 6);
  if (!last || last.kind !== "summary") {
    errors.push("Slot 6 must be a summary card.");
  }

  const sortedPositions = blueprint.slots.map((slot) => slot.position).sort((a, b) => a - b);
  const expected = [1, 2, 3, 4, 5, 6];
  if (JSON.stringify(sortedPositions) !== JSON.stringify(expected)) {
    errors.push("Blueprint positions must be contiguous from 1 to 6.");
  }

  return errors;
}
