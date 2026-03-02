/**
 * VPULZ ELITE POST-WORKOUT CARD SYSTEM
 * Cinematic • Psychological • Premium
 * 
 * PRODUCTION-READY IMPLEMENTATION
 */

# VPULZ Elite Post-Workout Card System

## Overview

The Vpulz app now features a premium, cinematic, and psychologically compelling post-workout card system. Each card is **export-safe**, **share-ready**, and optimized for social media sharing. The system is fully responsive, non-overlapping, and production-ready.

---

## Card System Architecture

All 6 cards follow a unified architecture:

### **Card 1: "YOU VS YOU"** — Psychological Battle
**Concept:** Internal competition. You don't compete with others—you compete with who you were.

- **Layout:** Vertical split (Past You / Today You)
- **Past You:** Volume & Duration from last session
- **Center:** +{PROGRESS_PERCENT}% STRONGER badge
- **Today You:** Current volume & duration with subtle glow
- **Bottom:** Philosophical quote

**Visual Style:**
- Dark background (#0A0E14)
- Two facing silhouettes
- Center divider with progress percentage
- Subtle glow on winning side
- Philosophical text box with cyan accent

---

### **Card 2: "GRAVITY BROKEN"** — Cinematic Strength
**Headline:** "You Moved the Earth"

- **Main Stat:** Total volume in massive typography (54px)
- **Comparison:** Fun translation of volume (e.g., "like lifting an elephant")
- **Supporting Metrics:** Duration, Sets, Exercises
- **Cinematic Footer:** "Gravity has no match against you"

**Visual Style:**
- Pure black background (#0F0F0F)
- Large volume box with green accent
- Typography-driven design
- Dramatic and minimal

---

### **Card 3: "HEART & STEEL"** — Hybrid Performance
**Concept:** Cardiovascular + Mechanical performance matrix

- **Top:** Session duration
- **Center:** Heart icon (♡) with waveform transition visual
- **Left:** Cardiovascular metrics (Calories)
- **Right:** Mechanical metrics (Volume)
- **Bottom:** Intensity score bar (0-10)

**Visual Style:**
- Performance lab aesthetic (#0A1820)
- Heart symbol with pink color
- Intensity bar with progress fill
- Professional / athletic vibe

---

### **Card 4: "BLUEPRINT OF WAR"** — Tactical Debrief
**Concept:** Military precision workout summary

- **Title:** Workout name
- **Core Metrics:** Sets, Exercises, Target zone, Volume
- **Status Box:** "MISSION COMPLETED"
- **Footer:** Operation date

**Visual Style:**
- Tactical schematic layout (#0A0F1B)
- Cyan borders and accents
- Icon placeholders (mission-style)
- Minimal, precise typography

---

### **Card 5: "POWER DNA"** — Biotech Evolution
**Concept:** Your strength is evolving into your DNA

- **Top:** Vpulz logo with lightning symbol
- **Center:** DNA strand visual (vertical bar)
- **Left Column:** Volume, Sets, Duration
- **Right Column:** Top lift, PR status
- **Bottom:** "Evolution in Progress"

**Visual Style:**
- Dark background (#0C0F18)
- Green DNA strand accent
- Biotech / future aesthetic
- Side-by-side metric boxes

---

### **Card 6: "BLACKOUT ELITE"** — Luxury Athlete
**Concept:** Pure dominance. No clutter. Elite status.

- **Top Right:** Small gold badge (if PR achieved)
- **Main:** Volume in massive typography
- **Center Line:** Duration • Sets
- **Secondary Info:** Exercises, Target zone
- **Footer:** "ELITE STATUS"

**Visual Style:**
- Pure black (#000000)
- Gold accents only
- Minimal spacing
- Luxury / exclusive feel

---

## Design System

### **Color Palette**
```
Dark Backgrounds:
  - #0A0E14 (Primary dark)
  - #0A1820 (Secondary dark)
  - #0C0F18 (Tertiary dark)
  - #000000 (Pure black for luxury)

Text:
  - #E5ECF5 (Primary text)
  - #8BA2C2 (Secondary text)

Accents:
  - #00D1FF (Cyan)
  - #7CFF6B (Green)
  - #FF6B9D (Pink)
  - #FFD700 (Gold)
```

### **Typography Hierarchy**
```
Primary Metric:     42–48px, weight 900, letter-spacing 1–2
Secondary Metric:   26–32px, weight 900
Label:              14–16px, weight 600–700
Micro Text:         11–13px, weight 600–700
Body Text:          14–16px, weight 500–600
```

### **Spacing System**
```
xs:   4px
sm:   8px
md:  12px
lg:  16px
xl:  20px
xxl: 24px (standard card padding)
```

### **Border Radius**
```
sm:  8px   (input fields, small elements)
md:  12px  (medium boxes)
lg:  16px  (larger containers)
xl:  24px  (card radius)
```

---

## Dynamic Data Binding

All 6 cards support the following dynamic placeholders:

```
{WORKOUT_NAME}        — Name of the workout
{WORKOUT_DATE}        — Date formatted
{DURATION}            — Session duration
{TOTAL_VOLUME}        — Total kg lifted
{TOTAL_SETS}          — Total sets completed
{TOTAL_EXERCISES}     — Number of unique exercises
{CALORIES}            — Estimated calories burned
{TOP_EXERCISE}        — Best-performing exercise
{TOP_WEIGHT}          — Max weight lifted
{PRIMARY_MUSCLE}      — Primary muscle group targeted
{PR_STATUS}           — "PR" if personal record, else "No PR"
{PROGRESS_PERCENT}    — % increase vs last session
{FUN_COMPARISON}      — Fun weight comparison (playful)
{INTENSITY_SCORE}     — 1–10 workout intensity rating
{LAST_VOLUME}         — Previous session volume
{LAST_DURATION}       — Previous session duration
```

Data mapping is handled by `cardDataMapper.ts`, which transforms session data into card-friendly format.

---

## Export-Safe Architecture

### **Critical Implementation Details**

#### 1. **Single Ref Container**
```tsx
const cardRef = useRef(null);

<PostWorkoutCardRenderer
  ref={cardRef}
  cardIndex={cardIndex}
  data={mapSessionToCardData(session)}
/>
```
Each card is wrapped in a single View ref for capture.

#### 2. **Gradient Inside Export Container**
All backgrounds and gradients are **inside** the ref'd View, never outside (prevents blank image bug).

#### 3. **Layout Settlement Timing**
```tsx
// Wait 150ms for layout to settle before capture
await new Promise(res => setTimeout(res, 150));
```
Ensures all elements are properly rendered before screenshot.

#### 4. **High-Resolution PNG Capture**
```tsx
const uri = await captureRef(ref, {
  format: 'png',
  quality: 1,      // Maximum quality
  result: 'tmpfile',
});
```

#### 5. **Button State Management**
```tsx
const [exporting, setExporting] = useState(false);

// Disable all buttons during capture
disabled={exporting}

// Re-enable only after complete
setExporting(false);
```

#### 6. **Robust Error Handling**
```tsx
try {
  // capture logic
} catch (e) {
  Alert.alert('Export Failed', err?.message || 'Try again.');
} finally {
  setExporting(false);
}
```

---

## Export & Share Logic

### **Three Export Modes**

#### **1. Share to Social**
```tsx
if (await Sharing.isAvailableAsync()) {
  await Sharing.shareAsync(uri, { 
    dialogTitle: 'Share Vpulz workout card' 
  });
}
```
Native share sheet for Instagram, WhatsApp, etc.

#### **2. Copy to Clipboard**
```tsx
const base64 = await captureRef(ref, {
  format: 'png',
  quality: 0.95,
  result: 'base64',
});
await Clipboard.setImageAsync(`data:image/png;base64,${base64}`);
```
Copy as image for direct paste into any app.

#### **3. Save to Gallery**
```tsx
const perm = await MediaLibrary.requestPermissionsAsync();
await MediaLibrary.saveToLibraryAsync(uri);
```
Persistent save with write permission check.

### **Platform-Specific Handling**
```tsx
// Expo Go on Android requires dev build for gallery access
const isExpoGoAndroid = Constants.appOwnership === 'expo' && Platform.OS === 'android';

if (mode === 'save' && isExpoGoAndroid) {
  showExpoGoMediaWarning();
  return;
}
```

---

## Performance Optimizations

### **No UI Freezing**
- All capture operations are async
- Button disabled state prevents double-tap
- Loading indicator shown during export

### **No Blocking Thread**
- React Native async/await used throughout
- setTimeout for Layout settlement (non-blocking)
- captureRef is non-blocking native operation

### **No Infinite Re-renders**
- CardIndex state managed in summary screen only
- Data mapped once per session
- useRef for card ref (no re-render trigger)
- useMemo for card data

### **Visible Loading State**
```tsx
<Text style={styles.primaryButtonText}>
  {exporting ? 'Exporting...' : 'Export & Share'}
</Text>
```

---

## File Structure

```
expo-demo/
├── App.tsx                  (Main app, export/share logic)
├── components/
│   ├── ExerciseBlock.tsx
│   ├── SwipeableRow.tsx
│   └── PostWorkoutCards/
│       ├── CardStyles.ts    (Unified styling system)
│       ├── Card1PowerVolume.tsx       (YOU VS YOU)
│       ├── Card2CleanMetricsGrid.tsx  (GRAVITY BROKEN)
│       ├── Card3ProgressComparison.tsx (HEART & STEEL)
│       ├── Card4MuscleFocus.tsx       (BLUEPRINT OF WAR)
│       ├── Card5StoryMode.tsx         (POWER DNA)
│       ├── Card6EliteAthlete.tsx      (BLACKOUT ELITE)
│       ├── PostWorkoutCardRenderer.tsx (Dynamic renderer)
│       └── cardDataMapper.ts          (Dynamic data binding)
```

---

## Key Features Delivered

✅ **6 Unique Cinematic Cards** — Each with distinct psychology & visual identity
✅ **Export-Safe Design** — No blank image bugs, gradients inside container
✅ **Share-Ready** — Native share, clipboard, gallery save
✅ **Responsive Layout** — 90% width, 600px max, properly scaled
✅ **Robust Export Logic** — 150ms settle time, high-res PNG, button state
✅ **Dynamic Data** — All 16+ placeholders properly bound
✅ **Scalable Styling** — CardStyles.ts for unified design system
✅ **Performance** — No blocking, no infinite re-renders, loading state
✅ **TypeScript** — Full type safety across all components
✅ **Error Handling** — User-friendly error alerts

---

## Usage

1. **Log a workout** in the tracker
2. **Tap "Complete Workout"** to generate session
3. **Choose a card** (1–6) using the switcher buttons
4. **Export the card:**
   - 📱 Share to social media
   - 📋 Copy to clipboard
   - 💾 Save to device gallery

---

## Future Enhancements

- Advanced SVG illustrations for each card concept
- Animated transitions between cards
- Custom color themes per user
- Leaderboard / challenge integration
- Multi-card export (all 6 at once)
- Custom branding / logo overlay
- Watermark option for gym creators

---

**Generated:** February 2026
**Status:** Production Ready
**Quality Level:** Premium / Elite
