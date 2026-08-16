import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PaymentOrderResponse } from '@/services/api/ApiPaymentRepository';

export interface MobilePaymentState {
  currentPayment: PaymentOrderResponse | null;
  isProcessing: boolean;
  isVerified: boolean;
  error: string | null;
}

const initialState: MobilePaymentState = {
  currentPayment: null,
  isProcessing: false,
  isVerified: false,
  error: null,
};

export const paymentSlice = createSlice({
  name: 'payment',
  initialState,
  reducers: {
    setPaymentProcessing: (state, action: PayloadAction<boolean>) => {
      state.isProcessing = action.payload;
    },
    setInitiatePaymentSuccess: (state, action: PayloadAction<PaymentOrderResponse>) => {
      state.currentPayment = action.payload;
      state.isProcessing = false;
      state.error = null;
    },
    setVerifyPaymentSuccess: (state) => {
      state.isProcessing = false;
      state.isVerified = true;
      state.error = null;
    },
    setPaymentFailure: (state, action: PayloadAction<string>) => {
      state.isProcessing = false;
      state.isVerified = false;
      state.error = action.payload;
    },
    clearPaymentState: (state) => {
      state.currentPayment = null;
      state.isProcessing = false;
      state.isVerified = false;
      state.error = null;
    },
  },
});

export const {
  setPaymentProcessing,
  setInitiatePaymentSuccess,
  setVerifyPaymentSuccess,
  setPaymentFailure,
  clearPaymentState,
} = paymentSlice.actions;

export default paymentSlice.reducer;
