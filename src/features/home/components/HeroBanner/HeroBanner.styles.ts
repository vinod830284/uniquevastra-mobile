import { StyleSheet } from 'react-native';
import { colors, radius, shadows, spacing } from '@/theme';

export const styles = StyleSheet.create({
  container: {
    height: 240,
    borderRadius: radius.md,
    overflow: 'hidden',
    marginBottom: spacing.xs,
    ...shadows.sm,
  },
  imageBackground: {
    width: '100%',
    height: '100%',
  },
  image: {
    borderRadius: radius.md,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.48)',
    padding: spacing.lg,
    justifyContent: 'flex-end',
    alignItems: 'flex-start',
  },
  badge: {
    backgroundColor: colors.accent,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 3,
    borderRadius: radius.xs,
    marginBottom: spacing.xs + 2,
  },
  badgeText: {
    fontSize: 10,
    letterSpacing: 1.2,
    color: colors.primary,
  },
  title: {
    fontSize: 26,
    color: colors.surface,
    letterSpacing: 1,
    lineHeight: 30,
  },
  subtitle: {
    marginTop: 4,
    marginBottom: spacing.md,
    lineHeight: 18,
  },
  ctaBtn: {
    backgroundColor: colors.surface,
    borderColor: colors.surface,
    paddingHorizontal: spacing.lg,
  },
});
