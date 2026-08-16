import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from '@/theme';

export const styles = StyleSheet.create({
  container: {
    marginHorizontal: spacing.lg,
    marginVertical: spacing.lg,
  },
  card: {
    backgroundColor: colors.primary,
    borderRadius: radius.lg,
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  badge: {
    backgroundColor: colors.accentLight,
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
    borderRadius: radius.xs,
    marginBottom: spacing.xs,
  },
  title: {
    fontSize: 32,
    letterSpacing: -0.5,
    marginVertical: spacing.xs,
  },
  subtitle: {
    marginBottom: spacing.sm,
  },
  codePill: {
    borderWidth: 1,
    borderColor: colors.accent,
    borderStyle: 'dashed',
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
    borderRadius: radius.xs,
    marginBottom: spacing.lg,
  },
  btn: {
    paddingHorizontal: spacing.xl,
  },
});
