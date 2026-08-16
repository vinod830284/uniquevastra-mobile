import { useCallback, useEffect, useState } from 'react';
import { productRepository } from '../services/productRepository';
import { ProductFilters } from '../types';
import { Product } from '@/shared/types/models';

export interface UseProductsOptions {
  filters?: Partial<ProductFilters>;
  searchQuery?: string;
  pageSize?: number;
  autoFetch?: boolean;
}

export const useProducts = ({
  filters,
  searchQuery = '',
  pageSize = 12,
  autoFetch = true,
}: UseProductsOptions = {}) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [page, setPage] = useState<number>(1);
  const [total, setTotal] = useState<number>(0);
  const [hasMore, setHasMore] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadingMore, setLoadingMore] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchInitialProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await productRepository.getPaginatedProducts(
        1,
        pageSize,
        filters,
        searchQuery
      );
      setProducts(result.data);
      setPage(1);
      setTotal(result.total);
      setHasMore(result.hasMore);
    } catch (e) {
      setError('Failed to load products. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [filters, searchQuery, pageSize]);

  const loadMore = useCallback(async () => {
    if (loadingMore || !hasMore || loading) return;
    setLoadingMore(true);
    try {
      const nextPage = page + 1;
      const result = await productRepository.getPaginatedProducts(
        nextPage,
        pageSize,
        filters,
        searchQuery
      );
      setProducts((prev) => [...prev, ...result.data]);
      setPage(nextPage);
      setHasMore(result.hasMore);
    } catch (e) {
      console.error('Failed to load more products', e);
    } finally {
      setLoadingMore(false);
    }
  }, [loadingMore, hasMore, loading, page, pageSize, filters, searchQuery]);

  useEffect(() => {
    if (autoFetch) {
      fetchInitialProducts();
    }
  }, [fetchInitialProducts, autoFetch]);

  return {
    products,
    total,
    page,
    hasMore,
    loading,
    loadingMore,
    error,
    refresh: fetchInitialProducts,
    loadMore,
  };
};
