import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Order } from '@/shared/types/models';

export interface MobileOrderState {
  items: Order[];
  selectedOrder: Order | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: MobileOrderState = {
  items: [],
  selectedOrder: null,
  isLoading: false,
  error: null,
};

export const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    setOrderLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setOrdersSuccess: (state, action: PayloadAction<Order[]>) => {
      state.items = action.payload;
      state.isLoading = false;
      state.error = null;
    },
    setSelectedOrderSuccess: (state, action: PayloadAction<Order | null>) => {
      state.selectedOrder = action.payload;
      state.isLoading = false;
      state.error = null;
    },
    setOrderFailure: (state, action: PayloadAction<string>) => {
      state.isLoading = false;
      state.error = action.payload;
    },
    clearOrders: (state) => {
      state.items = [];
      state.selectedOrder = null;
      state.isLoading = false;
      state.error = null;
    },
  },
});

export const { setOrderLoading, setOrdersSuccess, setSelectedOrderSuccess, setOrderFailure, clearOrders } =
  orderSlice.actions;

export default orderSlice.reducer;
