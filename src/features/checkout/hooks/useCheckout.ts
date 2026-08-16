import { useCallback, useEffect } from 'react';
import { MOCK_DELIVERY_OPTIONS } from '../data/mockAddresses';
import { MOCK_PAYMENT_METHODS } from '../data/mockPaymentMethods';
import { useCheckoutStore } from '../store/checkoutStore';
import { Address, DeliveryOption, PaymentMethod } from '../types';
import { calculateCartPricing } from '@/domain/pricing/pricingEngine';
import { validateCart } from '@/features/cart/utils/cartUtils';
import { useAddresses } from '@/features/checkout/hooks/useAddresses';
import { useOrderStore } from '@/features/orders/store/orderStore';
import { usePromotionStore } from '@/features/promotions/store/promotionStore';
import { Order } from '@/shared/types/models';
import { useCartStore } from '@/store';
import { apiCheckoutRepository } from '@/services/api/ApiCheckoutRepository';
import { apiPaymentRepository } from '@/services/api/ApiPaymentRepository';

export const useCheckout = () => {
  const { selectedDefault } = useAddresses();
  const cartItems = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const appliedCoupon = usePromotionStore((state) => state.appliedCoupon);
  const removeCoupon = usePromotionStore((state) => state.removeCoupon);
  const createOrderInStore = useOrderStore((state) => state.createOrder);

  const {
    selectedAddress,
    setSelectedAddress,
    selectedDelivery,
    setSelectedDelivery,
    selectedPayment,
    setSelectedPayment,
    isPlacingOrder,
    setIsPlacingOrder,
    orderError,
    setOrderError,
    resetCheckout,
  } = useCheckoutStore();

  useEffect(() => {
    if (selectedDefault && (!selectedAddress || !selectedAddress.id)) {
      setSelectedAddress(selectedDefault);
    }
  }, [selectedDefault, selectedAddress, setSelectedAddress]);

  const pricing = calculateCartPricing(cartItems, appliedCoupon, {
    speed: selectedDelivery.id === 'express' ? 'express' : 'standard',
  });

  const placeOrder = useCallback(async (): Promise<Order | null> => {
    if (isPlacingOrder) {
      return null;
    }

    setOrderError(null);

    const cartValidation = validateCart(cartItems);
    if (!cartValidation.isValid) {
      setOrderError(cartValidation.errors[0] || 'Cart validation failed.');
      return null;
    }

    if (!selectedAddress) {
      setOrderError('Please select or add a delivery address.');
      return null;
    }

    setIsPlacingOrder(true);

    try {
      let createdOrder: Order;

      try {
        // Real Backend Order Creation
        createdOrder = await apiCheckoutRepository.createOrder(
          selectedAddress.id,
          appliedCoupon?.code,
          `idempotency_${Date.now()}`
        );

        if (selectedPayment.id !== 'cod') {
          await apiPaymentRepository.createPayment(createdOrder.id).catch(() => {});
        }
      } catch (err: any) {
        // Fallback for store demo
        createdOrder = await createOrderInStore(
          cartItems,
          selectedAddress,
          selectedDelivery,
          selectedPayment,
          pricing.baseSubtotal,
          pricing.productDiscount,
          pricing.deliveryFee,
          pricing.couponDiscount,
          pricing.total,
          {
            baseSubtotal: pricing.baseSubtotal,
            productDiscount: pricing.productDiscount,
            subtotal: pricing.subtotal,
            couponDiscount: pricing.couponDiscount,
            deliveryFee: pricing.deliveryFee,
            deliveryDiscount: pricing.deliveryDiscount,
            total: pricing.total,
            totalSavings: pricing.totalSavings,
            couponCode: appliedCoupon?.code,
          }
        );
      }

      await clearCart();
      removeCoupon();
      resetCheckout();
      setIsPlacingOrder(false);

      return createdOrder;
    } catch (e: any) {
      setIsPlacingOrder(false);
      setOrderError(e?.message || 'Unable to place your order. Please try again.');
      return null;
    }
  }, [
    isPlacingOrder,
    cartItems,
    selectedAddress,
    selectedDelivery,
    selectedPayment,
    pricing,
    appliedCoupon,
    createOrderInStore,
    clearCart,
    removeCoupon,
    resetCheckout,
    setIsPlacingOrder,
    setOrderError,
  ]);

  return {
    selectedAddress,
    setSelectedAddress,
    selectedDelivery,
    setSelectedDelivery,
    selectedPayment,
    setSelectedPayment,
    pricing,
    placingOrder: isPlacingOrder,
    orderError,
    placeOrder,
    deliveryOptions: MOCK_DELIVERY_OPTIONS,
    paymentMethods: MOCK_PAYMENT_METHODS,
  };
};
