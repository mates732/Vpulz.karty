/**
 * 🔌 ADAPTER: Bridges src/components/postWorkout/ into expo-demo
 * 
 * This file imports the production-ready PostWorkoutCard components
 * from the src/ folder and makes them available to the Expo app.
 */

import React from 'react';
import { View, StyleSheet } from 'react-native';

// Import from the src/ folder (production-ready components)
import { PostWorkoutCard } from '../../src/components/postWorkout';
import type { PostWorkoutData } from '../../src/components/postWorkout';

interface PostWorkoutCardAdapterProps {
  data: PostWorkoutData;
  cardIndex: number;
}

/**
 * Adapter component that wraps PostWorkoutCard with proper container styling
 */
export default function PostWorkoutCardAdapter({
  data,
  cardIndex,
}: PostWorkoutCardAdapterProps) {
  console.log(`[PostWorkoutCardAdapter] Rendering card ${cardIndex} of type:`, data.type);

  return (
    <View style={styles.cardContainer}>
      <PostWorkoutCard data={data} />
    </View>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    width: '100%',
    padding: 16,
  },
});

// Re-export the type for convenience
export type { PostWorkoutData };
