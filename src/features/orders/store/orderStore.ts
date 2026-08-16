import { create } from 'zustand';
import { Order, OrderStatus, OrderStoreState } from '../types';
import { PricingSnapshot } from '@/domain/pricing/pricingTypes';
import { apiOrderRepository } from '@/services/api/ApiOrderRepository';
import { apiCheckoutRepository } from '@/services/api/ApiCheckoutRepository';
import { store } from '@/store';
import { fetchOrdersThunk, cancelOrderThunk } from '@/features/orders/store/orderThunks';
import { createOrderThunk } from '@/features/checkout/store/checkoutThunks';

export interface ExtendedOrderStoreState extends OrderStoreState {
  cancelOrder: (orderId: string) => Promise<boolean>;
  fetchOrders: () => Promise<void>;
  createOrder: (
    items: any[],
    address: any,
    deliveryOption: any,
    paymentMethod: any,
    subtotal: number,
    discount: number,
    deliveryCharge: number,
    couponDiscount: number,
    total: number,
    pricingSnapshot?: PricingSnapshot
  ) => Promise<Order>;
}

export const useOrderStore = create<ExtendedOrderStoreState>((set, get) => ({
  orders: [],
  hydrated: false,

  fetchOrders: async () => {
    try {
      await store.dispatch(fetchOrdersThunk()).unwrap();
      const state = store.getState().order;
      set({ orders: state.items as any, hydrated: true });
    } catch {
      const state = store.getState().order;
      set({ orders: state.items as any, hydrated: true });
    }
  },

  hydrate: async () => {
    await get().fetchOrders();
  },

  createOrder: async (
    items,
    address,
    deliveryOption,
    paymentMethod,
    subtotal,
    discount,
    deliveryCharge,
    couponDiscount,
    total,
    pricingSnapshot
  ) => {
    const addressId = address?.id;
    if (!addressId) {
      throw new Error('Please select a valid delivery address before placing your order.');
    }

    const idempotencyKey = `idempotent_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
    const createdOrder = await store
      .dispatch(
        createOrderThunk({
          addressId,
          idempotencyKey,
        })
      )
      .unwrap();

    await get().fetchOrders();
    return createdOrder as any;
  },

  cancelOrder: async (orderId: string) => {
    try {
      await store.dispatch(cancelOrderThunk({ id: orderId })).unwrap();
      await get().fetchOrders();
      return true;
    } catch {
      return false;
    }
  },

  getOrders: () => {
    return get().orders;
  },

  getOrderById: (orderId) => {
    return get().orders.find((o) => o.id === orderId || o.orderNumber === orderId) || null;
  },

  clearOrders: () => {
    set({ orders: [] });
  },
}));

useOrderStore.getState().hydrate();
