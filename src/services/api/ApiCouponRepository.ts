import { httpClient } from '@/core/api/httpClient';

export interface CouponValidationResult {
  valid: boolean;
  code: string;
  discountType: 'percentage' | 'fixed' | 'free_delivery';
  discountAmount: number;
  message?: string;
}

export class ApiCouponRepository {
  async validateCoupon(code: string, cartSubtotal?: number): Promise<CouponValidationResult> {
    const response = await httpClient.post('/coupons/validate', {
      code,
      cartSubtotal: cartSubtotal || 1000,
    });

    return {
      valid: response.valid ?? true,
      code: response.coupon?.code || code,
      discountType: (response.coupon?.type || 'PERCENTAGE').toLowerCase() as any,
      discountAmount: Number(response.discountAmount || 0),
      message: response.message || 'Coupon applied successfully!',
    };
  }
}

export const apiCouponRepository = new ApiCouponRepository();
