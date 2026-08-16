import { ProductFilters, ProductSort } from '../types';
import { searchProducts } from './searchUtils';
import { Product } from '@/shared/types/models';

export const filterProducts = (
  products: Product[],
  filters: ProductFilters
): Product[] => {
  return products.filter((product) => {
    // 1. Category Filter
    if (
      filters.categories &&
      filters.categories.length > 0 &&
      !filters.categories.includes(product.category)
    ) {
      return false;
    }

    // 2. Size Filter
    if (filters.sizes && filters.sizes.length > 0) {
      const hasSize = product.sizes.some((s) => filters.sizes?.includes(s));
      if (!hasSize) return false;
    }

    // 3. Color Filter
    if (filters.colors && filters.colors.length > 0) {
      const hasColor = product.colors.some((c) =>
        filters.colors?.includes(c.name)
      );
      if (!hasColor) return false;
    }

    // 4. Price Filter
    const finalPrice = product.discountPrice || product.price;
    if (filters.minPrice !== undefined && finalPrice < filters.minPrice) {
      return false;
    }
    if (filters.maxPrice !== undefined && finalPrice > filters.maxPrice) {
      return false;
    }

    // 5. Rating Filter
    if (
      filters.minRating !== undefined &&
      (product.rating || 0) < filters.minRating
    ) {
      return false;
    }

    // 6. In-Stock Filter
    if (filters.inStock && !product.inStock) {
      return false;
    }

    return true;
  });
};

export const sortProducts = (
  products: Product[],
  sortOption: ProductSort
): Product[] => {
  const list = [...products];

  switch (sortOption) {
    case 'newest':
      return list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));

    case 'price_asc':
      return list.sort(
        (a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price)
      );

    case 'price_desc':
      return list.sort(
        (a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price)
      );

    case 'rating':
      return list.sort((a, b) => (b.rating || 0) - (a.rating || 0));

    case 'discount':
      return list.sort((a, b) => {
        const discA = a.discountPrice ? a.price - a.discountPrice : 0;
        const discB = b.discountPrice ? b.price - b.discountPrice : 0;
        return discB - discA;
      });

    case 'recommended':
    default:
      return list.sort((a, b) => (b.isTrending ? 1 : 0) - (a.isTrending ? 1 : 0));
  }
};

export const applyDiscoveryPipeline = (
  products: Product[],
  query: string,
  filters: ProductFilters,
  sortOption: ProductSort
): Product[] => {
  const searched = searchProducts(products, query);
  const filtered = filterProducts(searched, filters);
  return sortProducts(filtered, sortOption);
};
