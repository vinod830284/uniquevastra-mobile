import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from '@/theme';

export const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    overflow: 'hidden',
    marginBottom: spacing.md,
  },
  imagePlaceholder: {
    backgroundColor: colors.gray200,
  },
  content: {
    padding: spacing.sm + 2,
  },
  brandLine: {
    width: '40%',
    height: 8,
    backgroundColor: colors.gray200,
    borderRadius: radius.xs,
    marginBottom: 6,
  },
  titleLine: {
    width: '80%',
    height: 12,
    backgroundColor: colors.gray200,
    borderRadius: radius.xs,
    marginBottom: 8,
  },
  priceLine: {
    width: '50%',
    height: 14,
    backgroundColor: colors.gray200,
    borderRadius: radius.xs,
  },
});
