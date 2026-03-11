import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { PostWorkoutCarousel, mockWorkoutSummaryData } from '@/components/postWorkout';

export default function SandboxShareCardScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.headerWrap}>
        <Text style={styles.header}>VPULZ — Post-Workout Sandbox</Text>
        <Text style={styles.subheader}>Single render entry: PostWorkoutCarousel</Text>
      </View>
      <PostWorkoutCarousel data={mockWorkoutSummaryData} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#0B0D12',
  },
  headerWrap: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  header: {
    color: '#F8FAFC',
    fontSize: 20,
    fontWeight: '800',
  },
  subheader: {
    color: '#94A3B8',
    marginTop: 4,
    fontSize: 13,
    fontWeight: '500',
  },
});
