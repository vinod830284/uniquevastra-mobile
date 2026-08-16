import { useCallback, useMemo, useState } from 'react';
import { ProductFilters, ProductSort } from '../types';
import { applyDiscoveryPipeline } from '../utils/filterUtils';
import { generateSearchSuggestions } from '../utils/searchUtils';
import { MOCK_PRODUCTS_CATALOG } from '@/features/products/data/mockProducts';
import { Product } from '@/shared/types/models';

export const useSearch = (initialQuery: string = '') => {
  const [query, setQuery] = useState<string>(initialQuery);
  const [filters, setFilters] = useState<ProductFilters>({});
  const [sortOption, setSortOption] = useState<ProductSort>('recommended');
  const [isFilterOpen, setIsFilterOpen] = useState<boolean>(false);
  const [isSortOpen, setIsSortOpen] = useState<boolean>(false);

  const suggestions = useMemo(() => {
    return generateSearchSuggestions(MOCK_PRODUCTS_CATALOG, query);
  }, [query]);

  const results: Product[] = useMemo(() => {
    return applyDiscoveryPipeline(MOCK_PRODUCTS_CATALOG, query, filters, sortOption);
  }, [query, filters, sortOption]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.categories && filters.categories.length > 0) count += filters.categories.length;
    if (filters.sizes && filters.sizes.length > 0) count += filters.sizes.length;
    if (filters.colors && filters.colors.length > 0) count += filters.colors.length;
    if (filters.minPrice !== undefined || filters.maxPrice !== undefined) count += 1;
    if (filters.minRating !== undefined) count += 1;
    if (filters.inStock) count += 1;
    return count;
  }, [filters]);

  const resetFilters = useCallback(() => {
    setFilters({});
  }, []);

  return {
    query,
    setQuery,
    filters,
    setFilters,
    sortOption,
    setSortOption,
    isFilterOpen,
    setIsFilterOpen,
    isSortOpen,
    setIsSortOpen,
    suggestions,
    results,
    activeFilterCount,
    resetFilters,
  };
};
