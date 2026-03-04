# First set (6 cards) — quick start

Tento preset vytvoří funkční první sadu 6 karet, kde:

- karta 1 = `overview`
- karta 2 = `focus-muscle`
- karta 6 = `summary`
- zvýrazněná svalová partie na kartě 1 se odvodí z `topSet` cviku

## 1) Základní použití

```ts
import { generateFirstCardSet } from "../src/cardGenerator";

const set = generateFirstCardSet();
console.log(set.workoutType);            // "legs"
console.log(set.cards.length);           // 6
console.log(set.cards[0].kind);          // "overview"
console.log(set.cards[0].payload);       // obsahuje topSet + highlightedBody
```

## 2) Vlastní session vstup

```ts
import { generateCardSet } from "../src/cardGenerator";

const result = generateCardSet({
  session: {
    workoutName: "Leg Day A",
    startedAtISO: new Date().toISOString(),
    durationMinutes: 75,
    exercises: [
      { name: "Back Squat", sets: [{ reps: 4, weightKg: 150 }] },
    ],
  },
  preferredWorkoutType: "legs",
});
```

## 3) Co renderer dostane pro kartu 1

Karta 1 (`overview`) vrací payload s klíči:

- `durationMinutes`
- `totalVolumeKg`
- `totalSets`
- `totalExercises`
- `topSet` (`exerciseName`, `weightKg`, `reps`, `estimatedOneRepMax`, `primaryMuscle`)
- `highlightedBody` (`front[]`, `back[]`, `primaryRegion`, `primaryMuscle`)

To je připravené pro UI styl jako na referenční kartě: metriky vlevo + postava vpravo + zvýraznění svalové partie.
