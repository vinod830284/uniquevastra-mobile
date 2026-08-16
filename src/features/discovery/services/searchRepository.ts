import { ProductFilters, ProductSort, SearchSuggestionItem } from '../types';
import { applyDiscoveryPipeline } from '../utils/filterUtils';
import { generateSearchSuggestions } from '../utils/searchUtils';
import { MOCK_PRODUCTS_CATALOG } from '@/features/products/data/mockProducts';
import { Product } from '@/shared/types/models';

export interface ISearchRepository {
  search(
    query: string,
    filters?: ProductFilters,
    sortOption?: ProductSort
  ): Promise<Product[]>;
  getSuggestions(query: string): Promise<SearchSuggestionItem[]>;
}

export class MockSearchRepository implements ISearchRepository {
  async search(
    query: string = '',
    filters: ProductFilters = {},
    sortOption: ProductSort = 'recommended'
  ): Promise<Product[]> {
    await this.delay(80);
    return applyDiscoveryPipeline(MOCK_PRODUCTS_CATALOG, query, filters, sortOption);
  }

  async getSuggestions(query: string): Promise<SearchSuggestionItem[]> {
    await this.delay(40);
    return generateSearchSuggestions(MOCK_PRODUCTS_CATALOG, query);
  }

  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}

export const searchRepository = new MockSearchRepository();
