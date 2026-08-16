import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CartItem } from '@/shared/types/models';
import { CartResponse } from '@/services/api/ApiCartRepository';

export interface MobileCartState {
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  freeDeliveryThreshold: number;
  total: number;
  hasUnavailableItems: boolean;
  isLoading: boolean;
  error: string | null;
}

const initialState: MobileCartState = {
  items: [],
  subtotal: 0,
  deliveryFee: 0,
  freeDeliveryThreshold: 999,
  total: 0,
  hasUnavailableItems: false,
  isLoading: false,
  error: null,
};

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    setCartLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setCartSuccess: (state, action: PayloadAction<CartResponse>) => {
      state.items = action.payload.items;
      state.subtotal = action.payload.subtotal;
      state.deliveryFee = action.payload.deliveryFee || 0;
      state.freeDeliveryThreshold = action.payload.freeDeliveryThreshold || 999;
      state.total = action.payload.total || action.payload.subtotal;
      state.hasUnavailableItems = action.payload.hasUnavailableItems || false;
      state.isLoading = false;
      state.error = null;
    },
    setCartFailure: (state, action: PayloadAction<string>) => {
      state.isLoading = false;
      state.error = action.payload;
    },
    clearCartState: (state) => {
      state.items = [];
      state.subtotal = 0;
      state.deliveryFee = 0;
      state.total = 0;
      state.hasUnavailableItems = false;
      state.isLoading = false;
      state.error = null;
    },
  },
});

export const { setCartLoading, setCartSuccess, setCartFailure, clearCartState } = cartSlice.actions;

export default cartSlice.reducer;
