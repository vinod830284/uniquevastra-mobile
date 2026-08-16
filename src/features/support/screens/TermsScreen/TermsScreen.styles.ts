import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from '@/theme';

export const styles = StyleSheet.create({
  scrollContent: {
    padding: spacing.lg,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  title: {
    marginTop: spacing.xs,
  },
  bodyText: {
    marginTop: spacing.sm,
    lineHeight: 20,
  },
  heading: {
    marginTop: spacing.lg,
  },
});
