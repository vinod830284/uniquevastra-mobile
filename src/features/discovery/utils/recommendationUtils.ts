import { RecommendationContext } from '../types';
import { Product } from '@/shared/types/models';

export const getRecommendedProducts = (
  allProducts: Product[],
  context: RecommendationContext,
  limit: number = 6
): Product[] => {
  const { currentProduct, recentlyViewedIds = [], category } = context;

  // Filter out current product
  let candidates = allProducts.filter((p) => p.id !== currentProduct?.id);

  if (currentProduct) {
    candidates = candidates.sort((a, b) => {
      let scoreA = 0;
      let scoreB = 0;

      if (a.category === currentProduct.category) scoreA += 5;
      if (b.category === currentProduct.category) scoreB += 5;

      if (a.fit === currentProduct.fit) scoreA += 3;
      if (b.fit === currentProduct.fit) scoreB += 3;

      return scoreB - scoreA;
    });
  } else if (category) {
    candidates = candidates.filter((p) => p.category.toLowerCase() === category.toLowerCase());
  } else if (recentlyViewedIds.length > 0) {
    const recentProds = allProducts.filter((p) => recentlyViewedIds.includes(p.id));
    const recentCategories = new Set(recentProds.map((p) => p.category));

    candidates = candidates.sort((a, b) => {
      const scoreA = recentCategories.has(a.category) ? 3 : 0;
      const scoreB = recentCategories.has(b.category) ? 3 : 0;
      return scoreB - scoreA;
    });
  } else {
    candidates = candidates.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  }

  return candidates.slice(0, limit);
};
