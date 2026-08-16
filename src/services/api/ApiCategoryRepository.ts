import { httpClient } from '@/core/api/httpClient';
import { Category } from '@/shared/types/models';

export class ApiCategoryRepository {
  private mapBackendToFrontendCategory(backendCat: any): Category {
    return {
      id: backendCat.id,
      name: backendCat.name,
      slug: backendCat.slug,
      image: backendCat.imageUrl || backendCat.image || 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800',
      itemCount: backendCat.productCount || backendCat._count?.products || 12,
      featured: backendCat.isFeatured ?? true,
    };
  }

  async getCategories(): Promise<Category[]> {
    const response = await httpClient.get('/categories');
    const items: any[] = Array.isArray(response) ? response : response.items || [];
    return items.map((cat: any) => this.mapBackendToFrontendCategory(cat));
  }
}

export const apiCategoryRepository = new ApiCategoryRepository();
