import { RecommendationContext } from '../types';
import { getRecommendedProducts } from '../utils/recommendationUtils';
import { MOCK_PRODUCTS_CATALOG } from '@/features/products/data/mockProducts';
import { Product } from '@/shared/types/models';

export interface IRecommendationRepository {
  getTrendingProducts(limit?: number): Promise<Product[]>;
  getRecommendations(
    context: RecommendationContext,
    limit?: number
  ): Promise<Product[]>;
}

export class MockRecommendationRepository implements IRecommendationRepository {
  async getTrendingProducts(limit: number = 6): Promise<Product[]> {
    await this.delay(50);
    return MOCK_PRODUCTS_CATALOG.filter((p) => p.isTrending || p.rating! >= 4.7).slice(0, limit);
  }

  async getRecommendations(
    context: RecommendationContext,
    limit: number = 6
  ): Promise<Product[]> {
    await this.delay(60);
    return getRecommendedProducts(MOCK_PRODUCTS_CATALOG, context, limit);
  }

  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}

export const recommendationRepository = new MockRecommendationRepository();
