import { Coupon, CouponValidationResult } from '../types';
import { formatCurrency } from '@/domain/pricing/pricingUtils';
import { CartItem } from '@/shared/types/models';

export const validateCoupon = (
  coupon: Coupon | null | undefined,
  items: CartItem[],
  subtotal: number
): CouponValidationResult => {
  if (!coupon) {
    return {
      isValid: false,
      reason: 'INVALID_CODE',
      message: 'No coupon selected.',
    };
  }

  if (!coupon.isActive) {
    return {
      isValid: false,
      reason: 'INACTIVE',
      message: `Coupon "${coupon.code}" is currently inactive.`,
    };
  }

  if (coupon.expiresAt && new Date(coupon.expiresAt).getTime() < Date.now()) {
    return {
      isValid: false,
      reason: 'EXPIRED',
      message: `Coupon "${coupon.code}" has expired.`,
    };
  }

  if (
    coupon.minimumOrderValue !== undefined &&
    subtotal < coupon.minimumOrderValue
  ) {
    const diff = coupon.minimumOrderValue - subtotal;
    return {
      isValid: false,
      reason: 'MINIMUM_ORDER_NOT_MET',
      message: `Add ${formatCurrency(diff)} more to use coupon "${coupon.code}".`,
      shortMessage: `Requires min order of ${formatCurrency(coupon.minimumOrderValue)}`,
      amountNeeded: diff,
    };
  }

  if (coupon.eligibleCategories && coupon.eligibleCategories.length > 0) {
    const hasEligibleCategory = items.some((item) =>
      coupon.eligibleCategories?.includes(item.product.categoryId)
    );

    if (!hasEligibleCategory) {
      return {
        isValid: false,
        reason: 'INELIGIBLE_ITEMS',
        message: `Coupon "${coupon.code}" is not applicable to items in your bag.`,
      };
    }
  }

  return {
    isValid: true,
    reason: 'VALID',
    message: `✓ Coupon "${coupon.code}" applied successfully!`,
  };
};
