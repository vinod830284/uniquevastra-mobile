import { DeliveryOption } from '../types';
import { calculateCartTotals } from '@/features/cart/utils/cartCalculations';
import { CartCalculations, CartItem, Coupon } from '@/features/cart/types';

export interface CheckoutTotals extends CartCalculations {
  deliveryOptionFee: number;
}

export const calculateCheckoutTotals = (
  items: CartItem[],
  coupon: Coupon | null = null,
  selectedDelivery: DeliveryOption | null = null
): CheckoutTotals => {
  const cartTotals = calculateCartTotals(items, coupon);
  const deliveryOptionFee = selectedDelivery ? selectedDelivery.price : cartTotals.deliveryCharge;

  const grandTotal = Math.max(
    0,
    cartTotals.subtotal - cartTotals.couponDiscount + deliveryOptionFee
  );

  return {
    ...cartTotals,
    deliveryCharge: deliveryOptionFee,
    deliveryOptionFee,
    grandTotal,
  };
};
