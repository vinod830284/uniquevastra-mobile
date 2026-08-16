import { StyleSheet } from 'react-native';
import { colors, spacing } from '@/theme';

export const styles = StyleSheet.create({
  container: {
    marginVertical: spacing.md,
  },
  headerTitle: {
    marginBottom: spacing.xs + 2,
  },
  colorsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  colorCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  colorCircleSelected: {
    borderWidth: 2.5,
    borderColor: colors.primary,
  },
  colorCircleDisabled: {
    opacity: 0.3,
  },
});
