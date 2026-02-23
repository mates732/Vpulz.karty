// Lightweight session persistence with optional AsyncStorage fallback.
import { Platform } from 'react-native';

type Session = any;

let AsyncStorage: any | null = null;
try {
  // lazy require so Expo Go doesn't crash if native module isn't present
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  AsyncStorage = require('@react-native-async-storage/async-storage').default;
} catch (e) {
  AsyncStorage = null;
}

const KEY = 'vpulz_session_history_v1';

export async function loadHistory(): Promise<Session[]> {
  if (AsyncStorage) {
    try {
      const raw = await AsyncStorage.getItem(KEY);
      if (!raw) return [];
      return JSON.parse(raw);
    } catch (e) {
      return [];
    }
  }
  // fallback: return empty (in-memory only supported by the screen)
  return [];
}

export async function saveHistory(history: Session[]) {
  if (AsyncStorage) {
    try {
      await AsyncStorage.setItem(KEY, JSON.stringify(history));
    } catch (e) {
      // ignore
    }
  }
}

export default { loadHistory, saveHistory };
