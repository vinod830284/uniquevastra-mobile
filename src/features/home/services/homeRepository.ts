import { bannerApi } from '../api/bannerApi';
import {
  MOCK_COLLECTION_BANNER,
  MOCK_PROMOTIONAL_OFFER,
} from '../data/mockHomeData';
import { HomeContent } from '../types';
import { MOCK_CATEGORIES } from '@/features/categories/services/categoryRepository';
import { MOCK_PRODUCTS_CATALOG } from '@/features/products/data/mockProducts';

export interface IHomeRepository {
  getHomeContent(): Promise<HomeContent>;
}

export class MockHomeRepository implements IHomeRepository {
  async getHomeContent(): Promise<HomeContent> {
    const liveBanners = await bannerApi.getActiveBanners();

    return {
      heroBanners: liveBanners,
      categories: MOCK_CATEGORIES,
      newArrivals: MOCK_PRODUCTS_CATALOG.filter((p) => p.isNew).slice(0, 6),
      trendingProducts: MOCK_PRODUCTS_CATALOG.filter((p) => p.isTrending).slice(0, 6),
      bestSellers: MOCK_PRODUCTS_CATALOG.filter((p) => p.isBestseller || p.rating >= 4.7).slice(0, 6),
      collectionBanner: MOCK_COLLECTION_BANNER,
      offer: MOCK_PROMOTIONAL_OFFER,
    };
  }
}

export const homeRepository = new MockHomeRepository();
