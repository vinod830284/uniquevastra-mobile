import { StyleSheet } from 'react-native';
import { colors, radius, shadows, spacing } from '@/theme';

export const styles = StyleSheet.create({
  container: {
    marginHorizontal: spacing.lg,
    marginVertical: spacing.xl,
  },
  card: {
    height: 260,
    borderRadius: radius.lg,
    overflow: 'hidden',
    ...shadows.md,
  },
  bgImage: {
    width: '100%',
    height: '100%',
  },
  imageStyle: {
    borderRadius: radius.lg,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.52)',
    padding: spacing.xl,
    justifyContent: 'flex-end',
  },
  badge: {
    backgroundColor: colors.accent,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 3,
    borderRadius: radius.xs,
    alignSelf: 'flex-start',
    marginBottom: spacing.xs,
  },
  badgeText: {
    fontSize: 10,
    letterSpacing: 1.2,
    color: colors.primary,
  },
  title: {
    fontSize: 22,
    lineHeight: 28,
  },
  subtitle: {
    marginTop: spacing.xs,
    marginBottom: spacing.md,
  },
  ctaBtn: {
    alignSelf: 'flex-start',
    backgroundColor: colors.surface,
    borderColor: colors.surface,
    paddingHorizontal: spacing.lg,
  },
});
