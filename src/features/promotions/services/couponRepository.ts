import { MOCK_COUPONS, MOCK_OFFERS } from '../data/mockPromotions';
import { Coupon, Offer } from '../types';

export interface ICouponRepository {
  getAvailableCoupons(): Promise<Coupon[]>;
  getCouponByCode(code: string): Promise<Coupon | null>;
  getOffers(): Promise<Offer[]>;
}

export class MockCouponRepository implements ICouponRepository {
  async getAvailableCoupons(): Promise<Coupon[]> {
    await this.delay(100);
    return MOCK_COUPONS.filter((c) => c.isActive);
  }

  async getCouponByCode(code: string): Promise<Coupon | null> {
    await this.delay(50);
    const cleanCode = code.trim().toUpperCase();
    return MOCK_COUPONS.find((c) => c.code === cleanCode) || null;
  }

  async getOffers(): Promise<Offer[]> {
    await this.delay(100);
    return MOCK_OFFERS;
  }

  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}

export const couponRepository = new MockCouponRepository();
