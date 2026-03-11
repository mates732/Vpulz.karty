import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface SessionStatItem {
  label: string;
  value: string;
}

interface SessionStyleCardProps {
  topLabel: string;
  heroValue: string;
  heroSubtitle: string;
  stats: SessionStatItem[];
  highlightTitle: string;
  highlightLine: string;
  highlightAccent: string;
  bottomTagline?: string;
}

const ACCENT = '#E0455A';
const TEXT_PRIMARY = '#E8EBF2';
const TEXT_SECONDARY = '#9AA1B3';
const BORDER = 'rgba(154, 161, 179, 0.22)';
const SURFACE = '#0D101A';

export function SessionStyleCard({
  topLabel,
  heroValue,
  heroSubtitle,
  stats,
  highlightTitle,
  highlightLine,
  highlightAccent,
  bottomTagline = 'Train With Data.',
}: SessionStyleCardProps) {
  const safeStats = [...stats, ...Array(Math.max(0, 4 - stats.length)).fill({ label: '-', value: '-' })].slice(0, 4);

  return (
    <View style={styles.card}>
      <View style={styles.texture} pointerEvents="none" />

      <View style={styles.headerBlock}>
        <Text style={styles.headerText}>{topLabel}</Text>
        <View style={styles.separator} />
      </View>

      <View style={styles.heroBlock}>
        <Text style={styles.heroValue}>{heroValue}</Text>
        <Text style={styles.heroSubtitle}>{heroSubtitle}</Text>
      </View>

      <View style={styles.grid}>
        {safeStats.map((item, index) => (
          <View
            key={`${item.label}-${index}`}
            style={[
              styles.gridCell,
              index < 2 ? styles.rowDivider : null,
              index % 2 === 0 ? styles.colDivider : null,
            ]}
          >
            <Text style={styles.cellLabel}>{item.label}</Text>
            <Text style={styles.cellValue}>{item.value}</Text>
          </View>
        ))}
      </View>

      <View style={styles.highlightBlock}>
        <Text style={styles.highlightTitle}>{highlightTitle}</Text>
        <Text style={styles.highlightLine}>{highlightLine}</Text>
        <Text style={styles.highlightAccent}>{highlightAccent}</Text>
        <View style={styles.highlightBarTrack}>
          <View style={styles.highlightBarGlow} />
        </View>
      </View>

      <View style={styles.footer}>
        <View style={styles.separator} />
        <Text style={styles.tagline}>{bottomTagline}</Text>
        <Text style={styles.brand}>VPULZ</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    height: '100%',
    borderRadius: 22,
    backgroundColor: SURFACE,
    borderWidth: 1,
    borderColor: BORDER,
    paddingHorizontal: 18,
    paddingVertical: 14,
    overflow: 'hidden',
    justifyContent: 'space-between',
  },
  texture: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#0A0D16',
    opacity: 0.32,
  },
  headerBlock: {
    gap: 8,
  },
  headerText: {
    color: TEXT_SECONDARY,
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 3,
    textTransform: 'uppercase',
  },
  separator: {
    height: 1,
    backgroundColor: BORDER,
  },
  heroBlock: {
    alignItems: 'center',
    gap: 2,
    paddingTop: 2,
  },
  heroValue: {
    color: TEXT_PRIMARY,
    fontSize: 54,
    fontWeight: '900',
    lineHeight: 56,
    letterSpacing: 1,
  },
  heroSubtitle: {
    color: ACCENT,
    fontSize: 14,
    fontWeight: '600',
  },
  grid: {
    borderWidth: 1,
    borderColor: BORDER,
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: 'rgba(13, 16, 26, 0.68)',
  },
  gridCell: {
    width: '50%',
    paddingVertical: 10,
    paddingHorizontal: 10,
    minHeight: 72,
    justifyContent: 'center',
  },
  rowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
  },
  colDivider: {
    borderRightWidth: 1,
    borderRightColor: BORDER,
  },
  cellLabel: {
    color: TEXT_SECONDARY,
    fontSize: 11,
    letterSpacing: 0.8,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  cellValue: {
    marginTop: 4,
    color: TEXT_PRIMARY,
    fontSize: 16,
    fontWeight: '800',
  },
  highlightBlock: {
    alignItems: 'center',
    gap: 2,
    paddingTop: 4,
  },
  highlightTitle: {
    color: TEXT_PRIMARY,
    fontSize: 16,
    fontWeight: '800',
  },
  highlightLine: {
    color: TEXT_PRIMARY,
    fontSize: 13,
    fontWeight: '600',
  },
  highlightAccent: {
    color: ACCENT,
    fontSize: 36,
    fontWeight: '900',
    lineHeight: 40,
  },
  highlightBarTrack: {
    marginTop: 8,
    width: '76%',
    height: 8,
    borderRadius: 999,
    backgroundColor: 'rgba(224, 69, 90, 0.18)',
    overflow: 'hidden',
  },
  highlightBarGlow: {
    width: '62%',
    height: '100%',
    backgroundColor: ACCENT,
  },
  footer: {
    alignItems: 'center',
    gap: 8,
  },
  tagline: {
    color: TEXT_SECONDARY,
    fontSize: 11,
    fontWeight: '500',
  },
  brand: {
    color: TEXT_PRIMARY,
    fontSize: 18,
    letterSpacing: 3,
    fontWeight: '900',
  },
});
