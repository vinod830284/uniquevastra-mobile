import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from '@/theme';

export const styles = StyleSheet.create({
  container: {
    marginVertical: spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs + 2,
  },
  sizeGuideLink: {
    textDecorationLine: 'underline',
  },
  sizesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  sizeChip: {
    width: 48,
    height: 48,
    borderRadius: radius.sm,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.sm,
    marginBottom: spacing.xs,
  },
  sizeChipUnselected: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
  },
  sizeChipSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  sizeChipDisabled: {
    backgroundColor: colors.gray100,
    borderColor: colors.border,
    opacity: 0.5,
  },
  errorText: {
    marginTop: spacing.xxs,
  },
});
