import { useMemo } from 'react';
import { useDiscoveryStore } from '../store/discoveryStore';
import { MOCK_PRODUCTS_CATALOG } from '@/features/products/data/mockProducts';
import { Product } from '@/shared/types/models';

export const useRecentlyViewed = () => {
  const recentlyViewedIds = useDiscoveryStore((state) => state.recentlyViewedIds);
  const hydrated = useDiscoveryStore((state) => state.hydrated);
  const addRecentlyViewed = useDiscoveryStore((state) => state.addRecentlyViewed);
  const clearRecentlyViewed = useDiscoveryStore((state) => state.clearRecentlyViewed);

  const recentlyViewedProducts: Product[] = useMemo(() => {
    return recentlyViewedIds
      .map((id) => MOCK_PRODUCTS_CATALOG.find((p) => p.id === id))
      .filter((p): p is Product => Boolean(p));
  }, [recentlyViewedIds]);

  return {
    recentlyViewedIds,
    recentlyViewedProducts,
    hydrated,
    addRecentlyViewed,
    clearRecentlyViewed,
  };
};
