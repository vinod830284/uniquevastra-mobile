import { CartCalculations, CartItem, Coupon } from '../types';

export const MOCK_COUPONS: Record<string, Coupon> = {
  UVFIRST: {
    code: 'UVFIRST',
    type: 'percentage',
    value: 10,
    description: '10% OFF on your first apparel order',
  },
  UV500: {
    code: 'UV500',
    type: 'fixed',
    value: 500,
    minOrderValue: 1500,
    description: 'FLAT ₹500 OFF on orders above ₹1,500',
  },
};

export const calculateCartTotals = (
  items: CartItem[],
  appliedCoupon: Coupon | null = null
): CartCalculations => {
  let subtotal = 0;
  let totalMRP = 0;
  let itemCount = 0;

  items.forEach((item) => {
    const itemPrice = item.product.discountPrice || item.product.price;
    const itemMRP = item.product.price;

    subtotal += itemPrice * item.quantity;
    totalMRP += itemMRP * item.quantity;
    itemCount += item.quantity;
  });

  const totalDiscount = totalMRP > subtotal ? totalMRP - subtotal : 0;

  // Delivery charge rule: Free delivery for subtotal >= ₹999, else ₹49
  const deliveryCharge = items.length === 0 ? 0 : subtotal >= 999 ? 0 : 49;

  // Coupon calculations
  let couponDiscount = 0;
  if (appliedCoupon && subtotal > 0) {
    if (
      appliedCoupon.minOrderValue &&
      subtotal < appliedCoupon.minOrderValue
    ) {
      couponDiscount = 0;
    } else if (appliedCoupon.type === 'percentage') {
      couponDiscount = Math.round((subtotal * appliedCoupon.value) / 100);
    } else if (appliedCoupon.type === 'fixed') {
      couponDiscount = appliedCoupon.value;
    }
  }

  // Prevent coupon discount from exceeding subtotal
  if (couponDiscount > subtotal) {
    couponDiscount = subtotal;
  }

  const grandTotal = Math.max(0, subtotal - couponDiscount + deliveryCharge);

  return {
    subtotal,
    totalDiscount,
    deliveryCharge,
    couponDiscount,
    grandTotal,
    itemCount,
  };
};
