/**
 * 🧪 TEST SCREEN: View all PostWorkout card types
 * 
 * Use this screen to verify that:
 * 1. Components render correctly
 * 2. Styles are visible
 * 3. Console logs appear
 * 4. Cards are visually distinct
 */

import React from 'react';
import { View, ScrollView, Text, StyleSheet } from 'react-native';
import PostWorkoutCardAdapter from '../components/PostWorkoutCardAdapter';
import { allSampleCards } from '../data/samplePostWorkoutData';

export default function TestPostWorkoutCardsScreen() {
  console.log('[TestPostWorkoutCardsScreen] Mounting with', allSampleCards.length, 'cards');

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.header}>🧪 PostWorkout Cards Test</Text>
      <Text style={styles.subheader}>
        Check console for debug logs{'\n'}
        Look for visual differences between cards
      </Text>

      {allSampleCards.map((cardData, index) => (
        <View key={`card-${index}`} style={styles.cardWrapper}>
          <Text style={styles.cardLabel}>
            Card {index + 1}: {cardData.type}
          </Text>
          <PostWorkoutCardAdapter data={cardData} cardIndex={index} />
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0A',
  },
  content: {
    padding: 16,
  },
  header: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 8,
  },
  subheader: {
    color: '#6B7280',
    fontSize: 14,
    marginBottom: 24,
    lineHeight: 20,
  },
  cardWrapper: {
    marginBottom: 32,
  },
  cardLabel: {
    color: '#22D3EE',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
    textTransform: 'uppercase',
  },
});
