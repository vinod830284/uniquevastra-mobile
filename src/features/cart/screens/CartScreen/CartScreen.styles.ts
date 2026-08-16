import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from '@/theme';

export const styles = StyleSheet.create({
  listContent: {
    padding: spacing.lg,
  },
  footerContent: {
    marginTop: spacing.sm,
  },
  warningBanner: {
    backgroundColor: colors.errorLight,
    padding: spacing.sm + 2,
    borderRadius: radius.xs,
    marginVertical: spacing.xs,
    borderWidth: 1,
    borderColor: colors.error,
  },
});
