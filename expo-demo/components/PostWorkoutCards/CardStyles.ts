/**
 * VPULZ Card System - Scalable Styling
 * Unified color palette, typography, spacing, and border radius.
 */

export const CardColors = {
  // Backgrounds
  darkBackground: '#0A0E14',
  darkSecondary: '#0A1820',
  darkTertiary: '#0C0F18',
  darkPure: '#000000',

  // Text
  textPrimary: '#E5ECF5',
  textSecondary: '#8BA2C2',

  // Accents
  accentCyan: '#00D1FF',
  accentGreen: '#7CFF6B',
  accentPink: '#FF6B9D',
  accentGold: '#FFD700',

  // Utilities
  transparent: 'rgba(0, 0, 0, 0)',
  cyanLight: 'rgba(0, 209, 255, 0.1)',
  cyanLighter: 'rgba(0, 209, 255, 0.06)',
  greenLight: 'rgba(124, 255, 107, 0.1)',
  greenLighter: 'rgba(124, 255, 107, 0.08)',
};

export const CardTypography = {
  // Sizes
  title: { fontSize: 28, fontWeight: '900' as const, letterSpacing: 1 },
  bigMetric: { fontSize: 48, fontWeight: '900' as const },
  largeMetric: { fontSize: 42, fontWeight: '900' as const },
  mediumMetric: { fontSize: 28, fontWeight: '900' as const },
  smallMetric: { fontSize: 26, fontWeight: '900' as const },
  label: { fontSize: 14, fontWeight: '600' as const },
  body: { fontSize: 16, fontWeight: '500' as const },
  small: { fontSize: 13, fontWeight: '600' as const },
  micro: { fontSize: 11, fontWeight: '700' as const },
};

export const CardSpacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
};

export const CardRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
};

export const CardLayout = {
  cardWidth: 'responsive', // 90% width, max 600px (set in component)
  padding: CardSpacing.xxl,
  internalPadding: CardSpacing.xl,
  borderRadius: CardRadius.xl,
};

/**
 * Responsive helper for width calculation
 */
export const getCardWidth = (windowWidth: number) => {
  return Math.min(Math.round(windowWidth * 0.9), 600);
};
