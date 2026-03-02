/**
 * LUXURY VPULZ COLOR SYSTEM
 * High Visibility × Premium Aesthetic
 * 
 * 4-Layer Contrast Architecture:
 * Layer 1: Base Background (deep matte charcoal)
 * Layer 2: Card Surface (soft graphite with 2% noise)
 * Layer 3: Accent Panels (gradient panels behind main metrics)
 * Layer 4: Highlight Glow (radial glow behind numbers)
 */

// ==========================================
// LAYER 1: BASE BACKGROUND
// ==========================================
export const LAYER_1_BASE = '#0F1115';

// ==========================================
// LAYER 2: CARD SURFACE
// ==========================================
export const LAYER_2_CARD = '#161A20';

// ==========================================
// LAYER 3: ACCENT PANEL GRADIENTS
// ==========================================
export const GRADIENT_EMERALD = {
  start: '#0E3B2E',
  end: '#145C46',
};

export const GRADIENT_GOLD = {
  start: '#6B5315',
  end: '#A8822A',
};

// ==========================================
// LAYER 4: HIGHLIGHT GLOW COLORS
// ==========================================
export const GLOW_EMERALD = 'rgba(20, 92, 70, 0.18)'; // 18% opacity
export const GLOW_GOLD = 'rgba(168, 130, 42, 0.15)'; // 15% opacity
export const GLOW_EMERALD_STRONG = 'rgba(20, 92, 70, 0.25)'; // For muscle highlights

// ==========================================
// TYPOGRAPHY COLORS (HIGH VISIBILITY)
// ==========================================
export const TEXT_PRIMARY = '#FFFFFF'; // White - main metrics
export const TEXT_SECONDARY = '#D6D8DD'; // Soft white - secondary metrics
export const TEXT_LABEL = '#7B8088'; // Muted gray - labels

// ==========================================
// ACCENT COLORS (Numbers, Highlights, Icons)
// ==========================================
export const ACCENT_EMERALD = '#7CFF6B'; // Neon emerald
export const ACCENT_GOLD = '#FFD75F'; // Bright gold
export const ACCENT_CYAN = '#00D1FF'; // Performance blue

// ==========================================
// LAYERED BLACKS (Card 4 Elite)
// ==========================================
export const BLACK_BASE = '#0E0E10';
export const BLACK_CARD = '#14161B';

// ==========================================
// GRID & DIVIDERS
// ==========================================
export const GRID_LINE = 'rgba(255, 255, 255, 0.08)'; // 8% visible grid
export const DIVIDER_SUBTLE = 'rgba(255, 255, 255, 0.06)';
export const DIVIDER_STRONG = 'rgba(255, 255, 255, 0.12)';

// ==========================================
// GRAPH & DATA VISUALIZATION
// ==========================================
export const GRAPH_LINE = '#7CFF6B'; // Neon emerald with glow
export const GRAPH_PEAK = '#FFD75F'; // Gold peak dot
export const GRAPH_GRID = 'rgba(255, 255, 255, 0.08)';

// ==========================================
// SHADOW & DEPTH
// ==========================================
export const SHADOW_SOFT = 'rgba(0, 0, 0, 0.3)';
export const SHADOW_STRONG = 'rgba(0, 0, 0, 0.5)';

// ==========================================
// 3D OBJECT MATERIALS (Reference Colors)
// ==========================================
export const OBJECT_BASE = '#2A2E35'; // Dark graphite for 3D objects
export const OBJECT_RIM_LIGHT = 'rgba(124, 255, 107, 0.4)'; // Emerald rim light

// ==========================================
// TYPOGRAPHY SCALE (VISIBILITY OPTIMIZED)
// ==========================================
export const TYPE_SCALE = {
  heroMetric: 56, // Main number (was 32-36)
  largeMetric: 48, // Secondary large (was 28)
  metric: 28, // Standard metric (was 20-24)
  body: 16, // Body text
  label: 11, // Small labels
  caption: 10, // Tiny captions
};

// ==========================================
// FONT WEIGHTS
// ==========================================
export const FONT_WEIGHT = {
  black: '900' as const,
  bold: '700' as const,
  semibold: '600' as const,
  medium: '500' as const,
};

// ==========================================
// SPACING (4PT GRID SYSTEM)
// ==========================================
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  hero: 40,
};

// ==========================================
// BORDER RADIUS
// ==========================================
export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  circle: 999,
};

// ==========================================
// GLOW EFFECTS (for text/icons)
// ==========================================
export const GLOW_EFFECT = {
  emerald: {
    textShadowColor: GLOW_EMERALD,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 12,
  },
  gold: {
    textShadowColor: GLOW_GOLD,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 12,
  },
};

// ==========================================
// HELPER: Gradient Props for LinearGradient
// ==========================================
export const getGradientProps = (type: 'emerald' | 'gold') => {
  const gradient = type === 'emerald' ? GRADIENT_EMERALD : GRADIENT_GOLD;
  return {
    colors: [gradient.start, gradient.end],
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  };
};
