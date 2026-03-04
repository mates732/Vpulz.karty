import { CARD_SET_SIZE, getBlueprintForWorkoutType, validateBlueprint } from "./blueprints";
import { buildCardsFromBlueprint } from "./cardBuilders";
import { aggregateMuscleLoad, toBodyHighlight } from "./muscleAggregation";
import { resolveWorkoutType } from "./workoutClassifier";
import type { CardSetGenerationInput, GeneratedCardSet } from "./types";

function validateGeneratedSet(cards: GeneratedCardSet["cards"]): string[] {
  const errors: string[] = [];

  if (cards.length !== 1) {
    errors.push(`Generated card set must contain exactly 1 card.`);
  }
  const first = cards.find((card) => card.position === 1);
  if (!first || first.kind !== "session-summary") {
    errors.push("Card 1 must be session-summary.");
  }

  return errors;
}

export function generateCardSet(input: CardSetGenerationInput): GeneratedCardSet {
  const classification = resolveWorkoutType(input.session, input.preferredWorkoutType);
  const blueprint = getBlueprintForWorkoutType(classification.type);
  const blueprintErrors = validateBlueprint(blueprint);

  const muscleLoad = aggregateMuscleLoad(input.session);
  const bodyHighlight = toBodyHighlight(muscleLoad);

  const cards = buildCardsFromBlueprint(blueprint, {
    session: input.session,
    classification,
    muscleLoad,
    bodyHighlight,
  });

  const generationErrors = validateGeneratedSet(cards);
  const errors = [...blueprintErrors, ...generationErrors];

  return {
    version: "v1",
    generatedAtISO: new Date().toISOString(),
    workoutType: classification.type,
    cards,
    validation: {
      valid: errors.length === 0,
      errors,
    },
  };
}
