import { CartItem } from '@/shared/types/models';

export interface PricingCalculationResult {
  baseSubtotal: number;
  productDiscount: number;
  subtotal: number;
  couponDiscount: number;
  deliveryFee: number;
  deliveryDiscount: number;
  total: number;
  totalSavings: number;
  isFreeDelivery: boolean;
  freeDeliveryThreshold: number;
  amountNeededForFreeDelivery: number;
  appliedCouponCode?: string;
  isCouponValid: boolean;
  couponValidationMessage?: string;
}

export interface PricingSnapshot {
  baseSubtotal: number;
  productDiscount: number;
  subtotal: number;
  couponDiscount: number;
  deliveryFee: number;
  deliveryDiscount: number;
  total: number;
  totalSavings: number;
  couponCode?: string;
}

export interface DeliveryRulesOptions {
  freeDeliveryThreshold?: number;
  standardDeliveryFee?: number;
  expressDeliveryFee?: number;
  speed?: 'standard' | 'express';
}
