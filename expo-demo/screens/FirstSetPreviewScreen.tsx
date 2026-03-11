import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import PostWorkoutCard from '../components/PostWorkoutCard';
import type { PostWorkoutData } from '../../src/components/postWorkout';
import { generateFirstCardSet } from '../../src/cardGenerator';

const placeholderCardPhoto = require('../assets/unnamed.jpg');

function toPostWorkoutCards(): PostWorkoutData[] {
  const generated = generateFirstCardSet();
  const card = generated.cards[0];
  if (!card || card.payload.kind !== 'overview') return [];
  const payload = card.payload;
  const avgWeight = Math.round(payload.totalVolumeKg / Math.max(payload.totalSets, 1));
  const topSet = payload.topSet;
  // Use available placeholder until branded assets are added
  const backgrounds = [
    placeholderCardPhoto,
    placeholderCardPhoto,
    placeholderCardPhoto,
  ];
  return backgrounds.map((bg, i) => ({
    type: 'session-summary',
    workoutName: payload.workoutName,
    date: new Date().toISOString().slice(0, 10),
    duration: payload.durationMinutes,
    totalVolume: payload.totalVolumeKg,
    totalSets: payload.totalSets,
    avgWeight,
    sessionLabel: payload.sessionLabel,
    topSetExercise: topSet?.exerciseName,
    topSetWeightKg: topSet?.weightKg,
    topSetReps: topSet?.reps,
    highlightedMuscle: payload.highlightedBody.primaryMuscle,
    highlightedMuscleIntensity: 0.86,
    cardBackgroundImage: bg,
  }));
}

export default function FirstSetPreviewScreen() {
  const cards = useMemo(() => toPostWorkoutCards(), []);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.header}>First Set Preview (6 cards)</Text>
      <Text style={styles.subheader}>Data jsou přímo z generateFirstCardSet() + placeholder background.</Text>

      {cards.map((cardData, index) => (
        <View key={`preview-card-${index}`} style={styles.cardWrapper}>
          <Text style={styles.cardLabel}>Card {index + 1}: {cardData.type}</Text>
          <PostWorkoutCard data={cardData} cardIndex={index} />
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#030712',
  },
  content: {
    padding: 16,
    paddingBottom: 56,
  },
  header: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 8,
  },
  subheader: {
    color: '#9CA3AF',
    fontSize: 14,
    marginBottom: 20,
  },
  cardWrapper: {
    marginBottom: 28,
  },
  cardLabel: {
    color: '#22D3EE',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 8,
    textTransform: 'uppercase',
  },
});
