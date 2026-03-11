import React, { useMemo } from 'react';
import { Dimensions, FlatList, ListRenderItemInfo, StyleSheet, View } from 'react-native';
import { PostWorkoutCard } from './PostWorkoutCard';
import { theme } from './core/theme';
import type { PostWorkoutCardType, WorkoutSummaryData } from './core/types';

interface PostWorkoutCarouselProps {
  data: WorkoutSummaryData;
}

const CARD_ORDER: PostWorkoutCardType[] = [
  'dashboard',
  'progression',
  'volume',
  'record',
  'stack',
  'intensity',
];

export function PostWorkoutCarousel({ data }: PostWorkoutCarouselProps) {
  const { width: screenWidth } = Dimensions.get('window');

  const normalizedData: WorkoutSummaryData = {
    ...data,
    muscleLoads: Array.isArray(data.muscleLoads)
      ? data.muscleLoads.map((entry) => ({ muscle: entry.muscle, volume: Number.isFinite(entry.volume) ? entry.volume : 0 }))
      : [],
    prs: Array.isArray(data.prs)
      ? data.prs.map((entry) => ({
        exerciseName: entry.exerciseName ?? 'Unknown Exercise',
        oldWeight: Number.isFinite(entry.oldWeight) ? entry.oldWeight : 0,
        newWeight: Number.isFinite(entry.newWeight) ? entry.newWeight : 0,
      }))
      : [],
    last4Volumes: Array.isArray(data.last4Volumes)
      ? data.last4Volumes.map((value) => (Number.isFinite(value) ? value : 0))
      : [],
  };

  console.log('POST WORKOUT DATA:', JSON.stringify(normalizedData, null, 2));

  const cards = useMemo(() => CARD_ORDER, []);

  const renderItem = ({ item }: ListRenderItemInfo<PostWorkoutCardType>) => {
    return (
      <View style={[styles.cardPage, { width: screenWidth, height: screenWidth }]}>
        <PostWorkoutCard type={item} data={normalizedData} />
      </View>
    );
  };

  return (
    <View style={[styles.wrapper, { height: screenWidth }]}>
      <FlatList
        data={cards}
        keyExtractor={(item) => item}
        renderItem={renderItem}
        horizontal
        pagingEnabled
        snapToAlignment="center"
        decelerationRate="fast"
        removeClippedSubviews
        showsHorizontalScrollIndicator={false}
        getItemLayout={(_, index) => ({
          length: screenWidth,
          offset: screenWidth * index,
          index,
        })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: theme.colors.background,
  },
  cardPage: {
    padding: theme.spacing.xs,
  },
});