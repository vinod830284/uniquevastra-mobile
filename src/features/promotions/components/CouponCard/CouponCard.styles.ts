import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from '@/theme';

export const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderStyle: 'dashed',
  },
  cardApplied: {
    borderColor: colors.success,
    backgroundColor: colors.successLight,
    borderStyle: 'solid',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  codeTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.gray100,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.xs,
  },
  codeText: {
    marginLeft: 6,
    letterSpacing: 1,
    fontSize: 13,
  },
  title: {
    fontSize: 14,
    marginTop: spacing.xs,
  },
  desc: {
    marginTop: 2,
    lineHeight: 16,
  },
  minSpendBox: {
    marginTop: spacing.xs + 2,
  },
});
