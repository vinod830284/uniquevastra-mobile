import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from '@/theme';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginVertical: spacing.sm,
  },
  currentPrice: {
    fontSize: 26,
  },
  originalPrice: {
    textDecorationLine: 'line-through',
    marginLeft: spacing.sm,
    fontSize: 16,
  },
  discountBadge: {
    backgroundColor: colors.saleTagBg,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.xs,
    marginLeft: spacing.sm,
  },
});
