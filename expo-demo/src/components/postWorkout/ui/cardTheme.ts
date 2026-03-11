/**
 * VPULZ Brand Bible — shared constants for all 6 card designs.
 * Colors, spacing and typography tokens live here so every card
 * stays visually consistent without duplicating magic values.
 */

export const C = {
  /* Backgrounds */
  bgPrimary: '#0A0A14',
  bgCard: '#12121E',
  surface: '#1C1C2E',

  /* Accents */
  accent: '#E63946',
  accentLight: '#FF6B6B',
  gold: '#FFD700',
  goldDark: '#B8860B',
  green: '#00E676',

  /* Text */
  white: '#FFFFFF',
  muted: '#8A8A9A',
  subtle: '#4A4A5A',
} as const;
