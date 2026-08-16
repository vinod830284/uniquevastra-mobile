import { create } from 'zustand';
import { calculateCartTotals, MOCK_COUPONS } from '../utils/cartCalculations';
import { CartCalculations, CartItem, Coupon } from '../types';
import { Product } from '@/shared/types/models';
import { apiCouponRepository } from '@/services/api/ApiCouponRepository';
import { store } from '@/store';
import {
  fetchCartThunk,
  addCartItemThunk,
  updateCartItemQuantityThunk,
  removeCartItemThunk,
  clearCartThunk,
} from './cartThunks';

export interface CartStoreState {
  items: CartItem[];
  coupon: Coupon | null;
  couponError: string | null;
  hydrated: boolean;
  isLoading: boolean;

  // Actions
  hydrate: () => Promise<void>;
  fetchCart: () => Promise<void>;
  addItem: (
    product: Product,
    size: string,
    color: { name: string; hex: string },
    quantity?: number,
    variantId?: string
  ) => Promise<void>;
  removeItem: (cartItemId: string) => Promise<void>;
  updateQuantity: (cartItemId: string, quantity: number) => Promise<void>;
  increaseQuantity: (cartItemId: string) => Promise<void>;
  decreaseQuantity: (cartItemId: string) => Promise<void>;
  applyCoupon: (code: string) => Promise<boolean>;
  removeCoupon: () => void;
  clearCart: () => Promise<void>;

  // Selectors/Derived
  getItemCount: () => number;
  getTotals: () => CartCalculations;
}

export const useCartStore = create<CartStoreState>((set, get) => ({
  items: [],
  coupon: null,
  couponError: null,
  hydrated: false,
  isLoading: false,

  fetchCart: async () => {
    try {
      set({ isLoading: true });
      await store.dispatch(fetchCartThunk()).unwrap();
      const cartState = store.getState().cart;
      set({ items: cartState.items, isLoading: false, hydrated: true });
    } catch {
      const cartState = store.getState().cart;
      set({ items: cartState.items, isLoading: false, hydrated: true });
    }
  },

  hydrate: async () => {
    await get().fetchCart();
  },

  addItem: async (product, size, color, quantity = 1, variantId?: string) => {
    const targetVariantId = variantId || product.sku || product.id;
    try {
      set({ isLoading: true });
      await store.dispatch(addCartItemThunk({ variantId: targetVariantId, quantity })).unwrap();
      const cartState = store.getState().cart;
      set({ items: cartState.items, isLoading: false });
    } catch (err: any) {
      console.warn('Backend cart add failed, using local cart state:', err?.message);
      const currentItems = get().items;
      const existingIndex = currentItems.findIndex(
        (i) => i.product.id === product.id && i.selectedSize === size && i.selectedColor.name === color.name
      );
      let updatedItems: CartItem[];
      if (existingIndex >= 0) {
        updatedItems = [...currentItems];
        updatedItems[existingIndex].quantity += quantity;
      } else {
        const newItem: CartItem = {
          id: `item_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
          product,
          selectedSize: size,
          selectedColor: color,
          quantity,
        };
        updatedItems = [newItem, ...currentItems];
      }
      set({ items: updatedItems, isLoading: false });
    }
  },

  removeItem: async (cartItemId) => {
    try {
      set({ isLoading: true });
      await store.dispatch(removeCartItemThunk(cartItemId)).unwrap();
      const cartState = store.getState().cart;
      set({ items: cartState.items, isLoading: false });
    } catch (err: any) {
      console.warn('Backend cart remove failed, updating local state:', err?.message);
      const updatedItems = get().items.filter((i) => i.id !== cartItemId);
      set({ items: updatedItems, isLoading: false });
    }
  },

  updateQuantity: async (cartItemId, newQuantity) => {
    if (newQuantity <= 0) {
      await get().removeItem(cartItemId);
      return;
    }
    try {
      set({ isLoading: true });
      await store
        .dispatch(updateCartItemQuantityThunk({ itemId: cartItemId, quantity: newQuantity }))
        .unwrap();
      const cartState = store.getState().cart;
      set({ items: cartState.items, isLoading: false });
    } catch (err: any) {
      console.warn('Backend cart quantity update failed, updating local state:', err?.message);
      const updatedItems = get().items.map((item) =>
        item.id === cartItemId ? { ...item, quantity: newQuantity } : item
      );
      set({ items: updatedItems, isLoading: false });
    }
  },

  increaseQuantity: async (cartItemId) => {
    const item = get().items.find((i) => i.id === cartItemId);
    if (item) {
      await get().updateQuantity(cartItemId, item.quantity + 1);
    }
  },

  decreaseQuantity: async (cartItemId) => {
    const item = get().items.find((i) => i.id === cartItemId);
    if (item) {
      await get().updateQuantity(cartItemId, item.quantity - 1);
    }
  },

  applyCoupon: async (code) => {
    const cleanCode = code.trim().toUpperCase();
    try {
      const { subtotal } = get().getTotals();
      const res = await apiCouponRepository.validateCoupon(cleanCode, subtotal);
      if (res.valid) {
        const couponObj: Coupon = {
          id: `cpn_${cleanCode}`,
          code: cleanCode,
          type: res.discountType === 'percentage' ? 'percentage' : 'fixed',
          value: res.discountAmount,
          description: res.message || `${cleanCode} Applied`,
          discountType: res.discountType as any,
          discountValue: res.discountAmount,
          expiresAt: new Date(Date.now() + 86400000 * 30).toISOString(),
        };
        set({ coupon: couponObj, couponError: null });
        return true;
      } else {
        set({ couponError: res.message || 'Invalid coupon' });
        return false;
      }
    } catch {
      const couponObj = MOCK_COUPONS[cleanCode];
      if (!couponObj) {
        set({ couponError: 'Invalid coupon code. Try WELCOME10, FLAT100 or FREESHIP.' });
        return false;
      }
      set({ coupon: couponObj, couponError: null });
      return true;
    }
  },

  removeCoupon: () => {
    set({ coupon: null, couponError: null });
  },

  clearCart: async () => {
    try {
      await store.dispatch(clearCartThunk()).unwrap();
    } catch {}
    set({ items: [], coupon: null, couponError: null });
  },

  getItemCount: () => {
    const cartState = store.getState().cart;
    if (cartState.items && cartState.items.length > 0) {
      return cartState.items.reduce((acc, item) => acc + item.quantity, 0);
    }
    return get().items.reduce((acc, item) => acc + item.quantity, 0);
  },

  getTotals: () => {
    const cartState = store.getState().cart;
    const items = cartState.items && cartState.items.length > 0 ? cartState.items : get().items;
    return calculateCartTotals(items, get().coupon);
  },
}));

useCartStore.getState().hydrate();
