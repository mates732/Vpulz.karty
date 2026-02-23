import React, { useMemo } from 'react';
import { View, Text, ScrollView, StyleSheet, Dimensions } from 'react-native';
import Card1Dinosaur from '../components/Card1Dinosaur';
import Card2Heatmap from '../components/Card2Heatmap';
import Card3Radar from '../components/Card3Radar';
import Card4Gauge from '../components/Card4Gauge';
import Card5Bars from '../components/Card5Bars';
import Card6Summary from '../components/Card6Summary';

const MOCK_WORKOUT = {
  user: { weightKg: 120, heightCm: 198 },
  muscle_distribution: { legs: 0.32, back: 0.28, chest: 0.15, shoulders: 0.1, arms: 0.08, core: 0.07 },
  metrics: { strength: 90, endurance: 70, technique: 65, power: 80, mobility: 50, consistency: 75 }
};

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = 280;
const GAP = 16;

export default function WorkoutSummaryScreen() {
  const cards = useMemo(() => ([
    <Card1Dinosaur key="beast" weight={MOCK_WORKOUT.user.weightKg} />,
    <Card2Heatmap key="heatmap" distribution={MOCK_WORKOUT.muscle_distribution} />,
    <Card3Radar key="radar" metrics={MOCK_WORKOUT.metrics} />,
    <Card4Gauge key="gauge" value={MOCK_WORKOUT.metrics.power} />,
    <Card5Bars key="bars" data={[80, 60, 40]} />,
    <Card6Summary key="summary" metrics={MOCK_WORKOUT.metrics} />,
  ]), []);

  return (
    <View style={styles.screen}>
      <Text style={styles.header}>Vpulz — Workout Summary</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        decelerationRate="fast"
        snapToInterval={CARD_WIDTH + GAP}
        snapToAlignment="start"
        contentContainerStyle={styles.scroller}
      >
        {cards.map((card, idx) => (
          <View key={idx} style={[styles.cardWrap, { width: CARD_WIDTH }]}>
            {card}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#020617', paddingTop: 12 },
  header: { color: '#fff', fontSize: 20, fontWeight: '700', marginHorizontal: 20, marginBottom: 12 },
  scroller: { paddingHorizontal: (SCREEN_WIDTH - CARD_WIDTH) / 2, gap: GAP },
  cardWrap: { marginRight: GAP },
});
