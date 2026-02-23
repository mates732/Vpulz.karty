# Vpulz Project — Quick Start

## Expo App Start Instructions

If you see `ConfigError: Cannot resolve entry file: The main field defined in your package.json points to an unresolvable or non-existent path`, it means Expo is trying to start from the wrong folder.

**Correct way:**

From the Expo app folder:
```powershell
cd "C:\Users\Matyáš\generace karet\expo-demo"
npx expo start -c
```

Or, from the project root, specify the app folder:
```powershell
cd "C:\Users\Matyáš\generace karet"
npm run start:expo
:: or on Windows directly:
start-expo.bat
```

This ensures Expo uses the correct `package.json` and entry file.

---

For Python tracker and renderer, see `scripts/README_INSTALL.md`.
