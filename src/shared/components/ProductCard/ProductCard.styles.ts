import { StyleSheet } from 'react-native';
import { colors, radius, shadows, spacing, typography } from '@/theme';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    overflow: 'hidden',
    marginBottom: spacing.md,
    ...shadows.sm,
  },
  imageWrapper: {
    backgroundColor: colors.gray100,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  badgeRow: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
  },
  discountBadge: {
    backgroundColor: colors.saleTagBg,
    paddingHorizontal: spacing.xs + 2,
    paddingVertical: spacing.xxs + 1,
    borderRadius: radius.xs,
  },
  discountText: {
    ...typography.label,
    color: colors.saleTagText,
    fontWeight: '700',
    fontSize: 10,
  },
  newBadge: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.xs + 2,
    paddingVertical: spacing.xxs + 1,
    borderRadius: radius.xs,
  },
  newBadgeText: {
    ...typography.label,
    color: colors.surface,
    fontWeight: '700',
    fontSize: 10,
  },
  wishlistBtn: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.sm,
  },
  content: {
    padding: spacing.sm + 2,
  },
  brand: {
    ...typography.label,
    color: colors.textMuted,
    letterSpacing: 1,
    fontSize: 9,
    marginBottom: 2,
  },
  title: {
    ...typography.bodyMedium,
    color: colors.textPrimary,
    fontSize: 13,
    fontWeight: '600',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xxs,
  },
  ratingText: {
    ...typography.caption,
    fontSize: 11,
    fontWeight: '600',
    color: colors.textPrimary,
    marginLeft: 3,
  },
  reviewCount: {
    ...typography.caption,
    fontSize: 11,
    color: colors.textMuted,
    marginLeft: 2,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: spacing.xs,
  },
  price: {
    ...typography.subtitle,
    fontSize: 14,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  originalPrice: {
    ...typography.caption,
    fontSize: 11,
    color: colors.textMuted,
    textDecorationLine: 'line-through',
    marginLeft: spacing.xs,
  },
});
