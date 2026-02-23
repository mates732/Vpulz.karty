// Lightweight shim so Expo Go doesn't crash if react-native-share is imported.
// It delegates to the built-in React Native Share module.
import { Share } from 'react-native';

// Quick sanity log so we can confirm the shim is loaded in Metro.
console.log('[shim] react-native-share shim loaded');

async function shareFallback(options = {}) {
  const message = options.message ?? options.url ?? '';
  const url = options.url;
  const title = options.title ?? 'Share';
  try {
    await Share.share({ message, url, title });
  } catch (e) {
    // swallow errors to avoid crashing in Expo Go
  }
}

const exported = {
  open: shareFallback,
  shareSingle: shareFallback,
  Share: shareFallback,
};

// Support both default and named imports patterns used by react-native-share callers.
export default exported;
export const Social = { shareSingle: shareFallback };
export const ShareSocial = exported;
