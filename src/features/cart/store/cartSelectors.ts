import { RootState } from '@/store';

export const selectCartItems = (state: RootState) => state.cart.items;
export const selectCartSubtotal = (state: RootState) => state.cart.subtotal;
export const selectCartDeliveryFee = (state: RootState) => state.cart.deliveryFee;
export const selectCartFreeDeliveryThreshold = (state: RootState) => state.cart.freeDeliveryThreshold;
export const selectCartTotal = (state: RootState) => state.cart.total;
export const selectCartHasUnavailableItems = (state: RootState) => state.cart.hasUnavailableItems;
export const selectCartLoading = (state: RootState) => state.cart.isLoading;
export const selectCartError = (state: RootState) => state.cart.error;

export const selectCartTotalQuantity = (state: RootState) =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0);
