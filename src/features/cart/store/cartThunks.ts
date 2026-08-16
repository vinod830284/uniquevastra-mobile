import { createAsyncThunk } from '@reduxjs/toolkit';
import { apiCartRepository } from '@/services/api/ApiCartRepository';
import { setCartLoading, setCartSuccess, setCartFailure, clearCartState } from './cartSlice';

export const fetchCartThunk = createAsyncThunk('cart/fetchCart', async (_, { dispatch }) => {
  dispatch(setCartLoading(true));
  try {
    const res = await apiCartRepository.getCart();
    dispatch(setCartSuccess(res));
    return res;
  } catch (err: any) {
    const errMsg = err?.message || 'Failed to load cart';
    dispatch(setCartFailure(errMsg));
    throw err;
  }
});

export const addCartItemThunk = createAsyncThunk(
  'cart/addItem',
  async ({ variantId, quantity }: { variantId: string; quantity: number }, { dispatch }) => {
    dispatch(setCartLoading(true));
    try {
      const res = await apiCartRepository.addItem(variantId, quantity);
      dispatch(setCartSuccess(res));
      return res;
    } catch (err: any) {
      const errMsg = err?.message || 'Failed to add item to cart';
      dispatch(setCartFailure(errMsg));
      throw err;
    }
  }
);

export const updateCartItemQuantityThunk = createAsyncThunk(
  'cart/updateQuantity',
  async ({ itemId, quantity }: { itemId: string; quantity: number }, { dispatch }) => {
    dispatch(setCartLoading(true));
    try {
      if (quantity <= 0) {
        const res = await apiCartRepository.removeItem(itemId);
        dispatch(setCartSuccess(res));
        return res;
      }
      const res = await apiCartRepository.updateItem(itemId, quantity);
      dispatch(setCartSuccess(res));
      return res;
    } catch (err: any) {
      const errMsg = err?.message || 'Failed to update item quantity';
      dispatch(setCartFailure(errMsg));
      throw err;
    }
  }
);

export const removeCartItemThunk = createAsyncThunk(
  'cart/removeItem',
  async (itemId: string, { dispatch }) => {
    dispatch(setCartLoading(true));
    try {
      const res = await apiCartRepository.removeItem(itemId);
      dispatch(setCartSuccess(res));
      return res;
    } catch (err: any) {
      const errMsg = err?.message || 'Failed to remove cart item';
      dispatch(setCartFailure(errMsg));
      throw err;
    }
  }
);

export const clearCartThunk = createAsyncThunk('cart/clearCart', async (_, { dispatch }) => {
  dispatch(setCartLoading(true));
  try {
    await apiCartRepository.clearCart();
    dispatch(clearCartState());
  } catch (err: any) {
    const errMsg = err?.message || 'Failed to clear cart';
    dispatch(setCartFailure(errMsg));
    throw err;
  }
});
