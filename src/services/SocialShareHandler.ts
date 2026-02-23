// Use lazy imports so Expo Go (which lacks native share/fs modules) does not crash at startup.
import { generateShareImage } from './ImageCaptureService';
import { WorkoutSummary } from '../types/workout';

export async function shareImageUri(uri: string) {
  const normalizedPath = uri.startsWith('file://') ? uri.replace('file://', '') : uri;

  // Prefer the built-in React Native Share API; it works in Expo Go without native mods.
  const { Share } = await import('react-native');

  await Share.share({
    url: uri,
    message: uri,
  });

  // Best-effort cleanup only if react-native-fs is available in the host app.
  try {
    const rnfs = await import('react-native-fs');
    const cacheDir = rnfs.default?.CachesDirectoryPath ?? rnfs.CachesDirectoryPath;
    if (cacheDir && normalizedPath.startsWith(cacheDir)) {
      const exists = await rnfs.default?.exists(normalizedPath) ?? rnfs.exists(normalizedPath);
      if (exists) {
        await (rnfs.default?.unlink(normalizedPath) ?? rnfs.unlink(normalizedPath));
      }
    }
  } catch {
    // Ignore if fs module is not installed (Expo Go) or cleanup fails
  }
}

export async function shareWorkoutSummary(workoutData: WorkoutSummary) {
  const uri = await generateShareImage(workoutData);
  await shareImageUri(uri);
}
