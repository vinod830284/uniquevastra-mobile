import { httpClient } from '@/core/api/httpClient';
import { apiProductRepository } from './ApiProductRepository';
import { Product } from '@/shared/types/models';

export interface CollectionItem {
  id: string;
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
  bannerImageUrl?: string;
  isFeatured: boolean;
  productCount: number;
}

export class ApiCollectionRepository {
  async getCollections(): Promise<CollectionItem[]> {
    const response = await httpClient.get('/collections');
    const items: any[] = Array.isArray(response) ? response : response.items || [];
    return items.map((c: any) => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
      description: c.description || '',
      imageUrl: c.imageUrl || c.bannerImageUrl || 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800',
      bannerImageUrl: c.bannerImageUrl || c.imageUrl,
      isFeatured: c.isFeatured ?? true,
      productCount: (c.products || []).length || 8,
    }));
  }

  async getCollectionProducts(collectionId: string): Promise<Product[]> {
    const res = await apiProductRepository.getProducts({ collection: collectionId, limit: 50 });
    return res.items;
  }
}

export const apiCollectionRepository = new ApiCollectionRepository();
