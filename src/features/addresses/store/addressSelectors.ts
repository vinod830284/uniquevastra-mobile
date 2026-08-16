import { RootState } from '@/store';

export const selectAddresses = (state: RootState) => state.address.items;
export const selectDefaultAddress = (state: RootState) => state.address.defaultAddress;
export const selectAddressesLoading = (state: RootState) => state.address.isLoading;
export const selectAddressesError = (state: RootState) => state.address.error;
