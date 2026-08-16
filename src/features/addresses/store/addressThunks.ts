import { createAsyncThunk } from '@reduxjs/toolkit';
import { apiAddressRepository } from '@/services/api/ApiAddressRepository';
import { Address } from '@/shared/types/models';
import { setAddressLoading, setAddressesSuccess, setAddressFailure } from './addressSlice';

export const fetchAddressesThunk = createAsyncThunk('address/fetchAddresses', async (_, { dispatch }) => {
  dispatch(setAddressLoading(true));
  try {
    const items = await apiAddressRepository.getAddresses();
    dispatch(setAddressesSuccess(items));
    return items;
  } catch (err: any) {
    const errMsg = err?.message || 'Failed to fetch addresses';
    dispatch(setAddressFailure(errMsg));
    throw err;
  }
});

export const createAddressThunk = createAsyncThunk(
  'address/createAddress',
  async (draft: Omit<Address, 'id'>, { dispatch }) => {
    dispatch(setAddressLoading(true));
    try {
      await apiAddressRepository.createAddress(draft);
      const items = await apiAddressRepository.getAddresses();
      dispatch(setAddressesSuccess(items));
      return items;
    } catch (err: any) {
      const errMsg = err?.message || 'Failed to create address';
      dispatch(setAddressFailure(errMsg));
      throw err;
    }
  }
);

export const updateAddressThunk = createAsyncThunk(
  'address/updateAddress',
  async ({ id, updates }: { id: string; updates: Partial<Address> }, { dispatch }) => {
    dispatch(setAddressLoading(true));
    try {
      await apiAddressRepository.updateAddress(id, updates);
      const items = await apiAddressRepository.getAddresses();
      dispatch(setAddressesSuccess(items));
      return items;
    } catch (err: any) {
      const errMsg = err?.message || 'Failed to update address';
      dispatch(setAddressFailure(errMsg));
      throw err;
    }
  }
);

export const setDefaultAddressThunk = createAsyncThunk(
  'address/setDefaultAddress',
  async (id: string, { dispatch }) => {
    dispatch(setAddressLoading(true));
    try {
      await apiAddressRepository.setDefaultAddress(id);
      const items = await apiAddressRepository.getAddresses();
      dispatch(setAddressesSuccess(items));
      return items;
    } catch (err: any) {
      const errMsg = err?.message || 'Failed to set default address';
      dispatch(setAddressFailure(errMsg));
      throw err;
    }
  }
);

export const deleteAddressThunk = createAsyncThunk(
  'address/deleteAddress',
  async (id: string, { dispatch }) => {
    dispatch(setAddressLoading(true));
    try {
      await apiAddressRepository.deleteAddress(id);
      const items = await apiAddressRepository.getAddresses();
      dispatch(setAddressesSuccess(items));
      return items;
    } catch (err: any) {
      const errMsg = err?.message || 'Failed to delete address';
      dispatch(setAddressFailure(errMsg));
      throw err;
    }
  }
);
