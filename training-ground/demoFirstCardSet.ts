import { generateFirstCardSet } from "../src/cardGenerator";

const result = generateFirstCardSet();

console.log("Workout type:", result.workoutType);
console.log("Cards:", result.cards.length);
console.log("Validation:", result.validation);

const firstCard = result.cards[0];
console.log("First card kind:", firstCard.kind);
console.log("First card payload:", JSON.stringify(firstCard.payload, null, 2));
