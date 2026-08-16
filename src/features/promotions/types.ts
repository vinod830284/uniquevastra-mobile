import { CartItem } from '@/shared/types/models';

export type DiscountType = 'percentage' | 'fixed' | 'free_delivery';

export interface Coupon {
  id: string;
  code: string;
  title: string;
  description: string;
  discountType: DiscountType;
  discountValue: number;
  maxDiscount?: number;
  minimumOrderValue?: number;
  eligibleCategories?: string[];
  eligibleProducts?: string[];
  expiresAt?: string;
  usageLimit?: number;
  isActive: boolean;
}

export type CouponValidationReason =
  | 'VALID'
  | 'INVALID_CODE'
  | 'INACTIVE'
  | 'EXPIRED'
  | 'MINIMUM_ORDER_NOT_MET'
  | 'INELIGIBLE_ITEMS';

export interface CouponValidationResult {
  isValid: boolean;
  reason: CouponValidationReason;
  message: string;
  shortMessage?: string;
  amountNeeded?: number;
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  badge: string;
  image: string;
  offerType: 'discount' | 'category' | 'bundle' | 'shipping';
  discountValue?: string;
  startDate?: string;
  endDate?: string;
  eligibleCategories?: string[];
  actionType: 'category' | 'product' | 'search' | 'collection';
  actionId?: string;
}
