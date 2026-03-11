import React from 'react';
import { DashboardCard } from './cards/DashboardCard';
import { IntensityCard } from './cards/IntensityCard';
import { ProgressionCard } from './cards/ProgressionCard';
import { RecordCard } from './cards/RecordCard';
import { StackCard } from './cards/StackCard';
import { VolumeCard } from './cards/VolumeCard';
import type { PostWorkoutCardType, WorkoutSummaryData } from './core/types';

interface PostWorkoutCardProps {
  type: PostWorkoutCardType;
  data: WorkoutSummaryData;
}

export function PostWorkoutCard({ type, data }: PostWorkoutCardProps) {
  switch (type) {
    case 'dashboard':
      return <DashboardCard data={data} />;
    case 'progression':
      return <ProgressionCard data={data} />;
    case 'volume':
      return <VolumeCard data={data} />;
    case 'record':
      return <RecordCard data={data} />;
    case 'stack':
      return <StackCard data={data} />;
    case 'intensity':
      return <IntensityCard data={data} />;
    default:
      return null;
  }
}
