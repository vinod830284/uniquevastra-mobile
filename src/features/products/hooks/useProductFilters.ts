import { useCallback, useState } from 'react';
import { ProductFilters, SortOption } from '../types';

export const DEFAULT_FILTERS: ProductFilters = {
  categoryIds: [],
  sizes: [],
  colors: [],
  minPrice: 0,
  maxPrice: 5000,
  minRating: 0,
  sortBy: 'recommended',
  inStockOnly: false,
};

export const useProductFilters = (initialFilters?: Partial<ProductFilters>) => {
  const [filters, setFilters] = useState<ProductFilters>({
    ...DEFAULT_FILTERS,
    ...initialFilters,
  });

  const toggleCategory = useCallback((categoryId: string) => {
    setFilters((prev) => {
      const exists = prev.categoryIds.includes(categoryId);
      const updated = exists
        ? prev.categoryIds.filter((id) => id !== categoryId)
        : [...prev.categoryIds, categoryId];
      return { ...prev, categoryIds: updated };
    });
  }, []);

  const toggleSize = useCallback((size: string) => {
    setFilters((prev) => {
      const exists = prev.sizes.includes(size);
      const updated = exists
        ? prev.sizes.filter((s) => s !== size)
        : [...prev.sizes, size];
      return { ...prev, sizes: updated };
    });
  }, []);

  const toggleColor = useCallback((color: string) => {
    setFilters((prev) => {
      const exists = prev.colors.includes(color);
      const updated = exists
        ? prev.colors.filter((c) => c !== color)
        : [...prev.colors, color];
      return { ...prev, colors: updated };
    });
  }, []);

  const setPriceRange = useCallback((minPrice: number, maxPrice: number) => {
    setFilters((prev) => ({ ...prev, minPrice, maxPrice }));
  }, []);

  const setRating = useCallback((minRating: number) => {
    setFilters((prev) => ({ ...prev, minRating }));
  }, []);

  const setSortBy = useCallback((sortBy: SortOption) => {
    setFilters((prev) => ({ ...prev, sortBy }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
  }, []);

  const activeFilterCount =
    filters.categoryIds.length +
    filters.sizes.length +
    filters.colors.length +
    (filters.minPrice > 0 || filters.maxPrice < 5000 ? 1 : 0) +
    (filters.minRating > 0 ? 1 : 0);

  return {
    filters,
    setFilters,
    toggleCategory,
    toggleSize,
    toggleColor,
    setPriceRange,
    setRating,
    setSortBy,
    resetFilters,
    activeFilterCount,
  };
};
