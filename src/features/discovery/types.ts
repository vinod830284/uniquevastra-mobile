import { Product } from '@/shared/types/models';

export interface SearchHistoryItem {
  id: string;
  query: string;
  timestamp: number;
}

export type ProductSort =
  | 'recommended'
  | 'newest'
  | 'price_asc'
  | 'price_desc'
  | 'rating'
  | 'discount';

export interface ProductFilters {
  categories?: string[];
  sizes?: string[];
  colors?: string[];
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  inStock?: boolean;
}

export interface SearchSuggestionItem {
  id: string;
  text: string;
  category?: string;
  type: 'keyword' | 'category' | 'product';
}

export interface RecommendationContext {
  currentProduct?: Product;
  recentlyViewedIds?: string[];
  wishlistIds?: string[];
  category?: string;
}
