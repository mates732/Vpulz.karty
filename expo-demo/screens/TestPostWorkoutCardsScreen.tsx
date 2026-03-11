import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { PostWorkoutCarousel, mockWorkoutSummaryData } from '@/components/postWorkout';

export default function TestPostWorkoutCardsScreen() {
  console.log('[TestPostWorkoutCardsScreen] Mounting NEW carousel path');

  return (
    <View style={styles.container}>
      <Text style={styles.header}>🧪 PostWorkout Cards Test</Text>
      <Text style={styles.subheader}>New src/components/postWorkout path only</Text>
      <PostWorkoutCarousel data={mockWorkoutSummaryData} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0A',
  },
  header: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
  },
  subheader: {
    color: '#6B7280',
    fontSize: 14,
    marginHorizontal: 16,
    marginBottom: 12,
    lineHeight: 20,
  },
});
