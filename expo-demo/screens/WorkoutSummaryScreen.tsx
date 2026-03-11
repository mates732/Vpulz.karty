import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { PostWorkoutCarousel, mockWorkoutSummaryData } from '@/components/postWorkout';

export default function WorkoutSummaryScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.headerWrap}>
        <Text style={styles.header}>VPULZ — Post-Workout Cards</Text>
        <Text style={styles.subheader}>Swipe to view all 6 session cards</Text>
      </View>
      <PostWorkoutCarousel data={mockWorkoutSummaryData} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#020617',
  },
  headerWrap: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 4,
  },
  header: {
    color: '#F8FAFC',
    fontSize: 20,
    fontWeight: '800',
  },
  subheader: {
    color: '#94A3B8',
    fontSize: 13,
    fontWeight: '500',
  },
});
