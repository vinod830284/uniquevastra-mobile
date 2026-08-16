import { Product } from '@/shared/types/models';

export type SortOption =
  | 'recommended'
  | 'newest'
  | 'price_low_high'
  | 'price_high_low'
  | 'rating'
  | 'popularity';

export interface ProductFilters {
  categoryIds: string[];
  sizes: string[];
  colors: string[];
  minPrice: number;
  maxPrice: number;
  minRating: number;
  sortBy: SortOption;
  inStockOnly?: boolean;
}

export interface PaginatedResult<T> {
  data: T[];
  page: number;
  pageSize: number;
  total: number;
  hasMore: boolean;
}

export interface SearchHistoryItem {
  id: string;
  query: string;
  timestamp: number;
}
