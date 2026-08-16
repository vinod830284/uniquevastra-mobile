import { StyleSheet } from 'react-native';
import { colors, spacing } from '@/theme';

export const styles = StyleSheet.create({
  container: {
    marginVertical: spacing.xl,
    paddingHorizontal: spacing.lg,
  },
  btn: {
    borderColor: colors.error,
  },
});
