import { RootState } from '@/store';

export const selectCurrentPayment = (state: RootState) => state.payment.currentPayment;
export const selectPaymentProcessing = (state: RootState) => state.payment.isProcessing;
export const selectPaymentVerified = (state: RootState) => state.payment.isVerified;
export const selectPaymentError = (state: RootState) => state.payment.error;
