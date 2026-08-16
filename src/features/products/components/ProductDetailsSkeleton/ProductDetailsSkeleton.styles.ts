import { Dimensions, StyleSheet } from 'react-native';
import { colors, radius, spacing } from '@/theme';

const { width: WINDOW_WIDTH } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  imagePlaceholder: {
    width: WINDOW_WIDTH,
    height: WINDOW_WIDTH * 1.2,
    backgroundColor: colors.gray200,
  },
  content: {
    padding: spacing.lg,
  },
  brandLine: {
    width: '30%',
    height: 10,
    backgroundColor: colors.gray200,
    borderRadius: radius.xs,
    marginBottom: spacing.xs,
  },
  titleLine: {
    width: '85%',
    height: 22,
    backgroundColor: colors.gray200,
    borderRadius: radius.xs,
    marginBottom: spacing.sm,
  },
  priceLine: {
    width: '45%',
    height: 24,
    backgroundColor: colors.gray200,
    borderRadius: radius.xs,
    marginBottom: spacing.lg,
  },
  boxPlaceholder: {
    width: '100%',
    height: 120,
    backgroundColor: colors.gray100,
    borderRadius: radius.md,
  },
});
