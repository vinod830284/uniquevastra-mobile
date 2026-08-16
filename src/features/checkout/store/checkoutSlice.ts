import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CheckoutPreviewResponse } from '@/services/api/ApiCheckoutRepository';
import { Order } from '@/shared/types/models';

export interface MobileCheckoutState {
  selectedAddressId: string | null;
  preview: CheckoutPreviewResponse | null;
  createdOrder: Order | null;
  isLoading: boolean;
  isSubmitting: boolean;
  error: string | null;
}

const initialState: MobileCheckoutState = {
  selectedAddressId: null,
  preview: null,
  createdOrder: null,
  isLoading: false,
  isSubmitting: false,
  error: null,
};

export const checkoutSlice = createSlice({
  name: 'checkout',
  initialState,
  reducers: {
    setSelectedAddressId: (state, action: PayloadAction<string | null>) => {
      state.selectedAddressId = action.payload;
    },
    setCheckoutLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setCheckoutSubmitting: (state, action: PayloadAction<boolean>) => {
      state.isSubmitting = action.payload;
    },
    setCheckoutPreviewSuccess: (state, action: PayloadAction<CheckoutPreviewResponse>) => {
      state.preview = action.payload;
      state.isLoading = false;
      state.error = null;
    },
    setCreatedOrderSuccess: (state, action: PayloadAction<Order>) => {
      state.createdOrder = action.payload;
      state.isSubmitting = false;
      state.error = null;
    },
    setCheckoutFailure: (state, action: PayloadAction<string>) => {
      state.isLoading = false;
      state.isSubmitting = false;
      state.error = action.payload;
    },
    clearCheckoutState: (state) => {
      state.preview = null;
      state.createdOrder = null;
      state.isLoading = false;
      state.isSubmitting = false;
      state.error = null;
    },
  },
});

export const {
  setSelectedAddressId,
  setCheckoutLoading,
  setCheckoutSubmitting,
  setCheckoutPreviewSuccess,
  setCreatedOrderSuccess,
  setCheckoutFailure,
  clearCheckoutState,
} = checkoutSlice.actions;

export default checkoutSlice.reducer;
