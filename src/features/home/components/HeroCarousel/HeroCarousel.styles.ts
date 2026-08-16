import { StyleSheet } from 'react-native';
import { colors, spacing } from '@/theme';

export const styles = StyleSheet.create({
  staticContainer: {
    marginVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
  },
  container: {
    marginVertical: spacing.sm,
  },
  listContent: {
    paddingHorizontal: spacing.lg,
  },
  slideWrapper: {
    marginRight: spacing.md,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.gray300,
    marginHorizontal: 3,
  },
  dotActive: {
    width: 16,
    backgroundColor: colors.primary,
  },
});
