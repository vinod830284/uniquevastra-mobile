import { createAsyncThunk } from '@reduxjs/toolkit';
import { apiCheckoutRepository } from '@/services/api/ApiCheckoutRepository';
import {
  setCheckoutLoading,
  setCheckoutSubmitting,
  setCheckoutPreviewSuccess,
  setCreatedOrderSuccess,
  setCheckoutFailure,
} from './checkoutSlice';

export const previewCheckoutThunk = createAsyncThunk(
  'checkout/preview',
  async (
    { addressId, couponCode }: { addressId?: string; couponCode?: string },
    { dispatch }
  ) => {
    dispatch(setCheckoutLoading(true));
    try {
      const res = await apiCheckoutRepository.previewCheckout(addressId, couponCode);
      dispatch(setCheckoutPreviewSuccess(res));
      return res;
    } catch (err: any) {
      const errMsg = err?.message || 'Failed to calculate checkout totals';
      dispatch(setCheckoutFailure(errMsg));
      throw err;
    }
  }
);

export const createOrderThunk = createAsyncThunk(
  'checkout/createOrder',
  async (
    {
      addressId,
      couponCode,
      idempotencyKey,
    }: {
      addressId: string;
      couponCode?: string;
      idempotencyKey?: string;
    },
    { dispatch }
  ) => {
    dispatch(setCheckoutSubmitting(true));
    try {
      const order = await apiCheckoutRepository.createOrder(addressId, couponCode, idempotencyKey);
      dispatch(setCreatedOrderSuccess(order));
      return order;
    } catch (err: any) {
      const errMsg = err?.message || 'Failed to place order. Please review your cart and address.';
      dispatch(setCheckoutFailure(errMsg));
      throw err;
    }
  }
);
