import { createAsyncThunk } from '@reduxjs/toolkit';
import { apiPaymentRepository, VerifyPaymentParams } from '@/services/api/ApiPaymentRepository';
import {
  setPaymentProcessing,
  setInitiatePaymentSuccess,
  setVerifyPaymentSuccess,
  setPaymentFailure,
} from './paymentSlice';

export const initiatePaymentThunk = createAsyncThunk(
  'payment/initiate',
  async (
    { orderId, method = 'CARD' }: { orderId: string; method?: string },
    { dispatch }
  ) => {
    dispatch(setPaymentProcessing(true));
    try {
      const res = await apiPaymentRepository.createPayment(orderId, method);
      dispatch(setInitiatePaymentSuccess(res));
      return res;
    } catch (err: any) {
      const errMsg = err?.message || 'Failed to initiate payment attempt';
      dispatch(setPaymentFailure(errMsg));
      throw err;
    }
  }
);

export const verifyPaymentThunk = createAsyncThunk(
  'payment/verify',
  async (params: VerifyPaymentParams, { dispatch }) => {
    dispatch(setPaymentProcessing(true));
    try {
      const res = await apiPaymentRepository.verifyPayment(params);
      dispatch(setVerifyPaymentSuccess());
      return res;
    } catch (err: any) {
      const errMsg = err?.message || 'Payment signature verification failed';
      dispatch(setPaymentFailure(errMsg));
      throw err;
    }
  }
);
