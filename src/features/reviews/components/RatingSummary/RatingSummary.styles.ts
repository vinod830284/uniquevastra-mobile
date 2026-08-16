import { StyleSheet } from 'react-native';
import { colors, spacing } from '@/theme';

export const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingRight: spacing.lg,
    borderRightWidth: 1,
    borderRightColor: colors.border,
  },
  bigScore: {
    fontSize: 38,
    lineHeight: 44,
    color: colors.textPrimary,
  },
  totalText: {
    marginTop: spacing.xs,
  },
});
