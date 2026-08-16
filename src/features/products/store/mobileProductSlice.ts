import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Product } from '@/shared/types/models';
import { ProductFilterParams } from '@/services/api/ApiProductRepository';

export interface MobileProductState {
  catalog: Product[];
  featured: Product[];
  newArrivals: Product[];
  selectedProduct: Product | null;
  total: number;
  page: number;
  limit: number;
  isLoading: boolean;
  error: string | null;
  filters: ProductFilterParams;
}

const initialState: MobileProductState = {
  catalog: [],
  featured: [],
  newArrivals: [],
  selectedProduct: null,
  total: 0,
  page: 1,
  limit: 20,
  isLoading: false,
  error: null,
  filters: {
    page: 1,
    limit: 20,
  },
};

export const mobileProductSlice = createSlice({
  name: 'mobileProduct',
  initialState,
  reducers: {
    setProductLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setProductFilters: (state, action: PayloadAction<Partial<ProductFilterParams>>) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    setCatalogSuccess: (state, action: PayloadAction<{ items: Product[]; total: number; page: number }>) => {
      state.catalog = action.payload.items;
      state.total = action.payload.total;
      state.page = action.payload.page;
      state.isLoading = false;
      state.error = null;
    },
    setFeaturedSuccess: (state, action: PayloadAction<Product[]>) => {
      state.featured = action.payload;
      state.isLoading = false;
    },
    setNewArrivalsSuccess: (state, action: PayloadAction<Product[]>) => {
      state.newArrivals = action.payload;
      state.isLoading = false;
    },
    setSelectedProductSuccess: (state, action: PayloadAction<Product | null>) => {
      state.selectedProduct = action.payload;
      state.isLoading = false;
      state.error = null;
    },
    setProductFailure: (state, action: PayloadAction<string>) => {
      state.isLoading = false;
      state.error = action.payload;
    },
    clearProductError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setProductLoading,
  setProductFilters,
  setCatalogSuccess,
  setFeaturedSuccess,
  setNewArrivalsSuccess,
  setSelectedProductSuccess,
  setProductFailure,
  clearProductError,
} = mobileProductSlice.actions;

export default mobileProductSlice.reducer;
