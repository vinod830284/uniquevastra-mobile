import { createAsyncThunk } from '@reduxjs/toolkit';
import { apiOrderRepository } from '@/services/api/ApiOrderRepository';
import { setOrderLoading, setOrdersSuccess, setSelectedOrderSuccess, setOrderFailure } from './orderSlice';

export const fetchOrdersThunk = createAsyncThunk('order/fetchOrders', async (_, { dispatch }) => {
  dispatch(setOrderLoading(true));
  try {
    const items = await apiOrderRepository.getOrders();
    dispatch(setOrdersSuccess(items));
    return items;
  } catch (err: any) {
    const errMsg = err?.message || 'Failed to fetch orders';
    dispatch(setOrderFailure(errMsg));
    throw err;
  }
});

export const fetchOrderByIdThunk = createAsyncThunk(
  'order/fetchById',
  async (id: string, { dispatch }) => {
    dispatch(setOrderLoading(true));
    try {
      const order = await apiOrderRepository.getOrderById(id);
      dispatch(setSelectedOrderSuccess(order));
      return order;
    } catch (err: any) {
      const errMsg = err?.message || 'Failed to fetch order details';
      dispatch(setOrderFailure(errMsg));
      throw err;
    }
  }
);

export const cancelOrderThunk = createAsyncThunk(
  'order/cancel',
  async ({ id, reason }: { id: string; reason?: string }, { dispatch }) => {
    dispatch(setOrderLoading(true));
    try {
      const order = await apiOrderRepository.cancelOrder(id, reason);
      dispatch(setSelectedOrderSuccess(order));
      dispatch(fetchOrdersThunk());
      return order;
    } catch (err: any) {
      const errMsg = err?.message || 'Failed to cancel order';
      dispatch(setOrderFailure(errMsg));
      throw err;
    }
  }
);
