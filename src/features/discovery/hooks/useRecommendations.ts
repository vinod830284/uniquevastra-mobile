import { useMemo } from 'react';
import { useRecentlyViewed } from './useRecentlyViewed';
import { getRecommendedProducts } from '../utils/recommendationUtils';
import { MOCK_PRODUCTS_CATALOG } from '@/features/products/data/mockProducts';
import { Product } from '@/shared/types/models';

export const useRecommendations = (currentProduct?: Product, category?: string) => {
  const { recentlyViewedIds } = useRecentlyViewed();

  const trendingProducts: Product[] = useMemo(() => {
    return MOCK_PRODUCTS_CATALOG.filter((p) => p.isTrending || (p.rating || 0) >= 4.7).slice(0, 6);
  }, []);

  const recommendedProducts: Product[] = useMemo(() => {
    return getRecommendedProducts(MOCK_PRODUCTS_CATALOG, {
      currentProduct,
      recentlyViewedIds,
      category,
    });
  }, [currentProduct, recentlyViewedIds, category]);

  return {
    trendingProducts,
    recommendedProducts,
  };
};
