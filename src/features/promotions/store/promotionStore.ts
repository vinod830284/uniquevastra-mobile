import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { MOCK_COUPONS } from '../data/mockPromotions';
import { Coupon, CouponValidationResult } from '../types';
import { validateCoupon } from '../utils/couponUtils';
import { CartItem } from '@/shared/types/models';

interface PromotionState {
  appliedCoupon: Coupon | null;
  applyCoupon: (code: string, items: CartItem[], subtotal: number) => CouponValidationResult;
  applyCouponObject: (coupon: Coupon, items: CartItem[], subtotal: number) => CouponValidationResult;
  removeCoupon: () => void;
}

export const usePromotionStore = create<PromotionState>()(
  persist(
    (set, get) => ({
      appliedCoupon: null,

      applyCoupon: (code, items, subtotal) => {
        const cleanCode = code.trim().toUpperCase();
        const found = MOCK_COUPONS.find((c) => c.code === cleanCode);

        if (!found) {
          return {
            isValid: false,
            reason: 'INVALID_CODE',
            message: 'Invalid coupon code. Try UVFIRST or UV500.',
          };
        }

        const validation = validateCoupon(found, items, subtotal);
        if (validation.isValid) {
          set({ appliedCoupon: found });
        }

        return validation;
      },

      applyCouponObject: (coupon, items, subtotal) => {
        const validation = validateCoupon(coupon, items, subtotal);
        if (validation.isValid) {
          set({ appliedCoupon: coupon });
        }

        return validation;
      },

      removeCoupon: () => {
        set({ appliedCoupon: null });
      },
    }),
    {
      name: '@uniquevastra_applied_coupon',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
