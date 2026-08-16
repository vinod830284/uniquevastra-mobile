import { RootState } from '@/store';

export const selectMobileProducts = (state: RootState) => state.mobileProduct.catalog;
export const selectMobileFeatured = (state: RootState) => state.mobileProduct.featured;
export const selectMobileNewArrivals = (state: RootState) => state.mobileProduct.newArrivals;
export const selectMobileSelectedProduct = (state: RootState) => state.mobileProduct.selectedProduct;
export const selectMobileProductsTotal = (state: RootState) => state.mobileProduct.total;
export const selectMobileProductsPage = (state: RootState) => state.mobileProduct.page;
export const selectMobileProductsLoading = (state: RootState) => state.mobileProduct.isLoading;
export const selectMobileProductsError = (state: RootState) => state.mobileProduct.error;
export const selectMobileProductFilters = (state: RootState) => state.mobileProduct.filters;
