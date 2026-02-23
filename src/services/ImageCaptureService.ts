import { ShareCardCaptureHostHandle } from '../components/ShareCardCaptureHost';
import { WorkoutSummary } from '../types/workout';

let hostHandle: ShareCardCaptureHostHandle | null = null;

export function registerShareCardHost(handle: ShareCardCaptureHostHandle) {
  hostHandle = handle;
}

export function unregisterShareCardHost() {
  hostHandle = null;
}

export async function generateShareImage(workoutData: WorkoutSummary): Promise<string> {
  if (!hostHandle) {
    throw new Error('ShareCardCaptureHost is not registered. Mount it and call registerShareCardHost.');
  }
  return hostHandle.captureCard(workoutData);
}
