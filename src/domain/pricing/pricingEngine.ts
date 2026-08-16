import { DeliveryRulesOptions, PricingCalculationResult } from './pricingTypes';
import { roundMoney } from './pricingUtils';
import { Coupon } from '@/features/promotions/types';
import { validateCoupon } from '@/features/promotions/utils/couponUtils';
import { CartItem } from '@/shared/types/models';

export const DEFAULT_FREE_DELIVERY_THRESHOLD = 1499;
export const DEFAULT_STANDARD_DELIVERY_FEE = 79;
export const DEFAULT_EXPRESS_DELIVERY_FEE = 149;

export const calculateCartPricing = (
  items: CartItem[],
  coupon: Coupon | null = null,
  deliveryOptions: DeliveryRulesOptions = {}
): PricingCalculationResult => {
  const {
    freeDeliveryThreshold = DEFAULT_FREE_DELIVERY_THRESHOLD,
    standardDeliveryFee = DEFAULT_STANDARD_DELIVERY_FEE,
    expressDeliveryFee = DEFAULT_EXPRESS_DELIVERY_FEE,
    speed = 'standard',
  } = deliveryOptions;

  if (!items || items.length === 0) {
    return {
      baseSubtotal: 0,
      productDiscount: 0,
      subtotal: 0,
      couponDiscount: 0,
      deliveryFee: 0,
      deliveryDiscount: 0,
      total: 0,
      totalSavings: 0,
      isFreeDelivery: false,
      freeDeliveryThreshold,
      amountNeededForFreeDelivery: freeDeliveryThreshold,
      isCouponValid: false,
    };
  }

  // 1. Calculate Base MRP & Product Net Subtotal
  let baseSubtotal = 0;
  let subtotal = 0;

  items.forEach((item) => {
    const qty = item.quantity || 1;
    const itemPrice = item.product.price;
    const itemDiscountPrice = item.product.discountPrice;

    const basePrice = itemDiscountPrice ? itemPrice : itemPrice;
    const finalPrice = itemDiscountPrice || itemPrice;

    baseSubtotal += (itemDiscountPrice ? itemPrice * 1.25 : basePrice) * qty;
    subtotal += finalPrice * qty;
  });

  baseSubtotal = roundMoney(baseSubtotal);
  subtotal = roundMoney(subtotal);
  const productDiscount = roundMoney(Math.max(0, baseSubtotal - subtotal));

  // 2. Coupon Validation & Discount
  let couponDiscount = 0;
  let isCouponValid = false;
  let couponValidationMessage: string | undefined;
  let hasFreeDeliveryCoupon = false;

  if (coupon) {
    const validation = validateCoupon(coupon, items, subtotal);
    isCouponValid = validation.isValid;
    couponValidationMessage = validation.message;

    if (isCouponValid) {
      if (coupon.discountType === 'percentage') {
        const rawDiscount = (subtotal * coupon.discountValue) / 100;
        couponDiscount = coupon.maxDiscount
          ? Math.min(rawDiscount, coupon.maxDiscount)
          : rawDiscount;
      } else if (coupon.discountType === 'fixed') {
        couponDiscount = Math.min(coupon.discountValue, subtotal);
      } else if (coupon.discountType === 'free_delivery') {
        hasFreeDeliveryCoupon = true;
      }
    }
  }

  couponDiscount = roundMoney(couponDiscount);

  // 3. Delivery Calculation
  const isEligibleForFreeDelivery = subtotal >= freeDeliveryThreshold || hasFreeDeliveryCoupon;
  const rawDeliveryFee = speed === 'express' ? expressDeliveryFee : standardDeliveryFee;

  let deliveryFee = isEligibleForFreeDelivery ? 0 : rawDeliveryFee;
  let deliveryDiscount = isEligibleForFreeDelivery ? (speed === 'express' ? 0 : standardDeliveryFee) : 0;

  if (hasFreeDeliveryCoupon) {
    deliveryFee = 0;
    deliveryDiscount = rawDeliveryFee;
  }

  deliveryFee = roundMoney(deliveryFee);
  deliveryDiscount = roundMoney(deliveryDiscount);

  // 4. Final Total & Savings
  const netBeforeDelivery = Math.max(0, subtotal - couponDiscount);
  const total = roundMoney(netBeforeDelivery + deliveryFee);
  const totalSavings = roundMoney(productDiscount + couponDiscount + (hasFreeDeliveryCoupon ? deliveryDiscount : (isEligibleForFreeDelivery ? standardDeliveryFee : 0)));

  const amountNeededForFreeDelivery = Math.max(
    0,
    freeDeliveryThreshold - subtotal
  );

  return {
    baseSubtotal,
    productDiscount,
    subtotal,
    couponDiscount,
    deliveryFee,
    deliveryDiscount,
    total,
    totalSavings,
    isFreeDelivery: isEligibleForFreeDelivery,
    freeDeliveryThreshold,
    amountNeededForFreeDelivery,
    appliedCouponCode: coupon?.code,
    isCouponValid,
    couponValidationMessage,
  };
};
