import React, { forwardRef } from 'react';
import Card1PowerVolume from './Card1PowerVolume';
import Card2CleanMetricsGrid from './Card2CleanMetricsGrid';
import Card3ProgressComparison from './Card3ProgressComparison';
import Card4MuscleFocus from './Card4MuscleFocus';
import Card5StoryMode from './Card5StoryMode';
import Card6EliteAthlete from './Card6EliteAthlete';

const cardComponents = [
  Card1PowerVolume,
  Card2CleanMetricsGrid,
  Card3ProgressComparison,
  Card4MuscleFocus,
  Card5StoryMode,
  Card6EliteAthlete,
];


interface PostWorkoutCardRendererProps {
  cardIndex: number;
  data: Record<string, any>;
  onReadyChange?: (ready: boolean) => void;
}

const PostWorkoutCardRenderer = forwardRef<any, PostWorkoutCardRendererProps>(({ cardIndex, data, onReadyChange }, ref) => {
  const CardComponent = cardComponents[cardIndex] || Card1PowerVolume;
  return <CardComponent ref={ref} data={data} onReadyChange={onReadyChange} />;
});

export default PostWorkoutCardRenderer;
