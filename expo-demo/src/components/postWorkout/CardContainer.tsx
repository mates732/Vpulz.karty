import React, { PropsWithChildren } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { theme } from './core/theme';

interface CardContainerProps extends PropsWithChildren {
  title: string;
  subtitle: string;
  accentColor: string;
}

export function CardContainer({ title, subtitle, accentColor, children }: CardContainerProps) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
        <View style={[styles.accent, { backgroundColor: accentColor }]} />
      </View>
      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    height: '100%',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: theme.spacing.lg,
    justifyContent: 'space-between',
    ...theme.cardShadow,
  },
  header: {
    gap: theme.spacing.xs,
  },
  title: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.overline,
    fontWeight: '800',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  subtitle: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.title,
    fontWeight: '600',
  },
  accent: {
    marginTop: theme.spacing.xs,
    width: 64,
    height: 3,
    borderRadius: theme.radius.pill,
  },
  content: {
    gap: theme.spacing.md,
  },
});
