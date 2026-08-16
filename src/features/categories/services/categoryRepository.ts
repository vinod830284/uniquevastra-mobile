import { Category } from '@/shared/types/models';
import { apiCategoryRepository } from '@/services/api/ApiCategoryRepository';

export interface ICategoryRepository {
  getCategories(): Promise<Category[]>;
  getCategoryBySlug(slug: string): Promise<Category | null>;
}

export const MOCK_CATEGORIES: Category[] = [
  {
    id: 'cat_oversized',
    name: 'Oversized Tees',
    slug: 'oversized-tees',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80',
    itemCount: 28,
    featured: true,
  },
  {
    id: 'cat_hoodies',
    name: 'Hoodies & Sweatshirts',
    slug: 'hoodies',
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&auto=format&fit=crop&q=80',
    itemCount: 16,
    featured: true,
  },
];

export class ProductionCategoryRepository implements ICategoryRepository {
  async getCategories(): Promise<Category[]> {
    try {
      const categories = await apiCategoryRepository.getCategories();
      return categories.length > 0 ? categories : MOCK_CATEGORIES;
    } catch {
      return MOCK_CATEGORIES;
    }
  }

  async getCategoryBySlug(slug: string): Promise<Category | null> {
    try {
      const cats = await this.getCategories();
      return cats.find((c) => c.slug === slug || c.id === slug) || null;
    } catch {
      return MOCK_CATEGORIES.find((c) => c.slug === slug) || null;
    }
  }
}

export const categoryRepository = new ProductionCategoryRepository();
