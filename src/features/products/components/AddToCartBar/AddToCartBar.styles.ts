import { StyleSheet } from 'react-native';
import { colors, shadows, spacing } from '@/theme';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    ...shadows.lg,
  },
  priceContainer: {
    marginRight: spacing.md,
  },
  buttonsContainer: {
    flex: 1,
    flexDirection: 'row',
  },
  addBtn: {
    flex: 1,
  },
  buyBtn: {
    marginLeft: spacing.sm,
  },
});
