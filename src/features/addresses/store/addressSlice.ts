import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Address } from '@/shared/types/models';

export interface MobileAddressState {
  items: Address[];
  defaultAddress: Address | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: MobileAddressState = {
  items: [],
  defaultAddress: null,
  isLoading: false,
  error: null,
};

export const addressSlice = createSlice({
  name: 'address',
  initialState,
  reducers: {
    setAddressLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setAddressesSuccess: (state, action: PayloadAction<Address[]>) => {
      state.items = action.payload;
      state.defaultAddress = action.payload.find((a) => a.isDefault) || action.payload[0] || null;
      state.isLoading = false;
      state.error = null;
    },
    setAddressFailure: (state, action: PayloadAction<string>) => {
      state.isLoading = false;
      state.error = action.payload;
    },
  },
});

export const { setAddressLoading, setAddressesSuccess, setAddressFailure } = addressSlice.actions;

export default addressSlice.reducer;
