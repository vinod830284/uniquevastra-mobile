import { CartItem as CoreCartItem } from '@/shared/types/models';

export type CartItem = CoreCartItem;

export interface Coupon {
  id?: string;
  code: string;
  type: 'percentage' | 'fixed';
  discountType?: 'percentage' | 'fixed' | 'free_delivery';
  value: number;
  discountValue?: number;
  minOrderValue?: number;
  description: string;
  expiresAt?: string;
}

export interface CartCalculations {
  subtotal: number;
  totalDiscount: number;
  deliveryCharge: number;
  couponDiscount: number;
  grandTotal: number;
  itemCount: number;
}
