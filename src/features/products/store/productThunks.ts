import { createAsyncThunk } from '@reduxjs/toolkit';
import { apiProductRepository, ProductFilterParams } from '@/services/api/ApiProductRepository';
import {
  setProductLoading,
  setCatalogSuccess,
  setFeaturedSuccess,
  setNewArrivalsSuccess,
  setSelectedProductSuccess,
  setProductFailure,
  setProductFilters,
} from './mobileProductSlice';
import { RootState } from '@/store';

export const fetchMobileProductsThunk = createAsyncThunk(
  'mobileProduct/fetchCatalog',
  async (overrideParams: Partial<ProductFilterParams> | undefined, { dispatch, getState }) => {
    dispatch(setProductLoading(true));
    try {
      const state = getState() as RootState;
      const currentFilters = state.mobileProduct.filters;
      const params = { ...currentFilters, ...overrideParams };

      if (overrideParams) {
        dispatch(setProductFilters(overrideParams));
      }

      const res = await apiProductRepository.getProducts(params);
      dispatch(
        setCatalogSuccess({
          items: res.items,
          total: res.total,
          page: params.page || 1,
        })
      );
      return res.items;
    } catch (err: any) {
      const errMsg = err?.message || 'Failed to load product catalog';
      dispatch(setProductFailure(errMsg));
      throw err;
    }
  }
);

export const fetchMobileProductByIdThunk = createAsyncThunk(
  'mobileProduct/fetchById',
  async (id: string, { dispatch }) => {
    dispatch(setProductLoading(true));
    try {
      const product = await apiProductRepository.getProductById(id);
      dispatch(setSelectedProductSuccess(product));
      return product;
    } catch (err: any) {
      const errMsg = err?.message || 'Failed to load product details';
      dispatch(setProductFailure(errMsg));
      throw err;
    }
  }
);

export const fetchFeaturedProductsThunk = createAsyncThunk(
  'mobileProduct/fetchFeatured',
  async (_, { dispatch }) => {
    try {
      const items = await apiProductRepository.getFeaturedProducts();
      dispatch(setFeaturedSuccess(items));
      return items;
    } catch (err: any) {
      console.warn('Failed to fetch featured products:', err?.message);
      return [];
    }
  }
);

export const fetchNewArrivalsProductsThunk = createAsyncThunk(
  'mobileProduct/fetchNewArrivals',
  async (_, { dispatch }) => {
    try {
      const items = await apiProductRepository.getNewArrivals();
      dispatch(setNewArrivalsSuccess(items));
      return items;
    } catch (err: any) {
      console.warn('Failed to fetch new arrivals:', err?.message);
      return [];
    }
  }
);
