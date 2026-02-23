# Vpulz Expo Demo — Workout Summary

This Expo demo renders a standalone `WorkoutSummaryScreen` with six analytics cards (mock data).

Run locally:

```bash
cd expo-demo
npx expo start --lan -c
```

Open with Expo Go on your iPhone (same Wi‑Fi) and scan the LAN QR code. If Expo Go can't parse the manifest or you need native modules, build an EAS dev client:

```bash
# login to expo and install eas-cli first
npx eas login
npm install -g eas-cli
npx eas build --profile development --platform ios
```

Notes:
- Uses TypeScript and React Native `StyleSheet` for styling.
- Uses `react-native-svg` for card visualizations and `@expo/vector-icons` for icons.
- If you want Tailwind (NativeWind), I can add it — tell me.
Expo demo for Vpulz share card capture

Quick start:

1. Install dependencies

```bash
cd expo-demo
npm install
npx expo install react-native-view-shot
```

2. Start Expo

```bash
npm run start
```

3. Open the app in Expo Go or a simulator and press "Capture Share Card" to create a captured image preview.

Note: This demo uses a simplified capture host and a mocked card rendering to verify the capture flow.
