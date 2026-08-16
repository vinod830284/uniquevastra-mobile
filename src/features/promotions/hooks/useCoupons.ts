import { useCallback, useEffect, useState } from 'react';
import { couponRepository } from '../services/couponRepository';
import { usePromotionStore } from '../store/promotionStore';
import { Coupon, CouponValidationResult } from '../types';
import { CartItem } from '@/shared/types/models';

export const useCoupons = (cartItems: CartItem[] = [], subtotal: number = 0) => {
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const appliedCoupon = usePromotionStore((state) => state.appliedCoupon);
  const applyCouponCode = usePromotionStore((state) => state.applyCoupon);
  const applyCouponObj = usePromotionStore((state) => state.applyCouponObject);
  const removeCoupon = usePromotionStore((state) => state.removeCoupon);

  useEffect(() => {
    couponRepository.getAvailableCoupons().then((data) => {
      setCoupons(data);
      setLoading(false);
    });
  }, []);

  const handleApplyCode = useCallback(
    (code: string): CouponValidationResult => {
      return applyCouponCode(code, cartItems, subtotal);
    },
    [applyCouponCode, cartItems, subtotal]
  );

  const handleApplyCoupon = useCallback(
    (coupon: Coupon): CouponValidationResult => {
      return applyCouponObj(coupon, cartItems, subtotal);
    },
    [applyCouponObj, cartItems, subtotal]
  );

  return {
    coupons,
    appliedCoupon,
    loading,
    applyCode: handleApplyCode,
    applyCoupon: handleApplyCoupon,
    removeCoupon,
  };
};
