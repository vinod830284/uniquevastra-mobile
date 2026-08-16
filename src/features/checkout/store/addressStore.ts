import { create } from 'zustand';
import { Address } from '@/shared/types/models';
import { apiAddressRepository } from '@/services/api/ApiAddressRepository';
import { store } from '@/store';
import {
  fetchAddressesThunk,
  createAddressThunk,
  updateAddressThunk,
  deleteAddressThunk,
  setDefaultAddressThunk,
} from '@/features/addresses/store/addressThunks';

export interface AddressStoreState {
  addresses: Address[];
  defaultAddressId: string | null;
  hydrated: boolean;
  isLoading: boolean;

  // Actions
  hydrate: () => Promise<void>;
  fetchAddresses: () => Promise<void>;
  addAddress: (address: Omit<Address, 'id'>) => Promise<Address | null>;
  updateAddress: (id: string, addressData: Partial<Address>) => Promise<void>;
  removeAddress: (id: string) => Promise<void>;
  setDefaultAddress: (id: string) => Promise<void>;
  getDefaultAddress: () => Address | null;
}

export const useAddressStore = create<AddressStoreState>((set, get) => ({
  addresses: [],
  defaultAddressId: null,
  hydrated: false,
  isLoading: false,

  fetchAddresses: async () => {
    try {
      set({ isLoading: true });
      await store.dispatch(fetchAddressesThunk()).unwrap();
      const state = store.getState().address;
      set({
        addresses: state.items,
        defaultAddressId: state.defaultAddress?.id || state.items[0]?.id || null,
        isLoading: false,
        hydrated: true,
      });
    } catch {
      set({ isLoading: false, hydrated: true });
    }
  },

  hydrate: async () => {
    await get().fetchAddresses();
  },

  addAddress: async (addressData) => {
    try {
      set({ isLoading: true });
      await store.dispatch(createAddressThunk(addressData)).unwrap();
      const state = store.getState().address;
      set({
        addresses: state.items,
        defaultAddressId: state.defaultAddress?.id || state.items[0]?.id || null,
        isLoading: false,
      });
      return state.items[state.items.length - 1] || null;
    } catch (err: any) {
      set({ isLoading: false });
      throw err;
    }
  },

  updateAddress: async (id, addressData) => {
    try {
      set({ isLoading: true });
      await store.dispatch(updateAddressThunk({ id, updates: addressData })).unwrap();
      const state = store.getState().address;
      set({
        addresses: state.items,
        defaultAddressId: state.defaultAddress?.id || state.items[0]?.id || null,
        isLoading: false,
      });
    } catch (err: any) {
      set({ isLoading: false });
      throw err;
    }
  },

  removeAddress: async (id) => {
    try {
      set({ isLoading: true });
      await store.dispatch(deleteAddressThunk(id)).unwrap();
      const state = store.getState().address;
      set({
        addresses: state.items,
        defaultAddressId: state.defaultAddress?.id || state.items[0]?.id || null,
        isLoading: false,
      });
    } catch (err: any) {
      set({ isLoading: false });
      throw err;
    }
  },

  setDefaultAddress: async (id) => {
    try {
      set({ isLoading: true });
      await store.dispatch(setDefaultAddressThunk(id)).unwrap();
      const state = store.getState().address;
      set({
        addresses: state.items,
        defaultAddressId: id,
        isLoading: false,
      });
    } catch (err: any) {
      set({ isLoading: false });
      throw err;
    }
  },

  getDefaultAddress: () => {
    const { addresses, defaultAddressId } = get();
    return (
      addresses.find((a) => a.id === defaultAddressId) ||
      addresses.find((a) => a.isDefault) ||
      addresses[0] ||
      null
    );
  },
}));

useAddressStore.getState().hydrate();
