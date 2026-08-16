import { RootState } from '@/store';

export const selectSelectedAddressId = (state: RootState) => state.checkout.selectedAddressId;
export const selectCheckoutPreview = (state: RootState) => state.checkout.preview;
export const selectCreatedOrder = (state: RootState) => state.checkout.createdOrder;
export const selectCheckoutLoading = (state: RootState) => state.checkout.isLoading;
export const selectCheckoutSubmitting = (state: RootState) => state.checkout.isSubmitting;
export const selectCheckoutError = (state: RootState) => state.checkout.error;
