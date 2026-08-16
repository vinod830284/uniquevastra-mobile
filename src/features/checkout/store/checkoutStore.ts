import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { MOCK_DELIVERY_OPTIONS } from '../data/mockAddresses';
import { MOCK_PAYMENT_METHODS } from '../data/mockPaymentMethods';
import { Address, DeliveryOption, PaymentMethod } from '../types';

interface CheckoutState {
  selectedAddress: Address | null;
  selectedDelivery: DeliveryOption;
  selectedPayment: PaymentMethod;
  isPlacingOrder: boolean;
  orderError: string | null;

  // Actions
  setSelectedAddress: (address: Address | null) => void;
  setSelectedDelivery: (delivery: DeliveryOption) => void;
  setSelectedPayment: (payment: PaymentMethod) => void;
  setIsPlacingOrder: (isPlacing: boolean) => void;
  setOrderError: (error: string | null) => void;
  resetCheckout: () => void;
}

export const useCheckoutStore = create<CheckoutState>()(
  persist(
    (set) => ({
      selectedAddress: null,
      selectedDelivery: MOCK_DELIVERY_OPTIONS[0],
      selectedPayment: MOCK_PAYMENT_METHODS[0],
      isPlacingOrder: false,
      orderError: null,

      setSelectedAddress: (address) => set({ selectedAddress: address }),
      setSelectedDelivery: (delivery) => set({ selectedDelivery: delivery }),
      setSelectedPayment: (payment) => set({ selectedPayment: payment }),
      setIsPlacingOrder: (isPlacing) => set({ isPlacingOrder: isPlacing }),
      setOrderError: (error) => set({ orderError: error }),
      resetCheckout: () =>
        set({
          isPlacingOrder: false,
          orderError: null,
        }),
    }),
    {
      name: '@uniquevastra_checkout_session',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
