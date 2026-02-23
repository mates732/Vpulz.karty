import React, { useRef } from 'react';
import { View, Button, StyleSheet } from 'react-native';
import ShareCardCaptureHost, { ShareCardCaptureHostHandle } from '../src/components/ShareCardCaptureHost';
import ShareCardContent from '../src/components/ShareCardContent';
import { createSampleWorkout } from '../src/types/sampleData';
import { shareWorkoutSummary } from '../src/services/SocialShareHandler';

const TestShareCard = () => {
  const captureHostRef = useRef<ShareCardCaptureHostHandle>(null);

  const handleCapture = async () => {
    if (!captureHostRef.current) {
      console.error('Capture host is not ready');
      return;
    }

    const workoutData = createSampleWorkout();
    try {
      const uri = await captureHostRef.current.captureCard(workoutData);
      console.log('Captured image URI:', uri);
    } catch (error) {
      console.error('Failed to capture card:', error);
    }
  };

  const handleShare = async () => {
    const workoutData = createSampleWorkout();
    try {
      await shareWorkoutSummary(workoutData);
      console.log('Workout summary shared successfully');
    } catch (error) {
      console.error('Failed to share workout summary:', error);
    }
  };

  return (
    <View style={styles.container}>
      <ShareCardCaptureHost ref={captureHostRef} />
      <ShareCardContent data={createSampleWorkout()} />
      <Button title="Capture Card" onPress={handleCapture} />
      <Button title="Share Workout" onPress={handleShare} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
});

export default TestShareCard;