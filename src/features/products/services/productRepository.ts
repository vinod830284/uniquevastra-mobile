import { PaginatedResult, ProductFilters } from '../types';
import { Product } from '@/shared/types/models';
import { apiProductRepository } from '@/services/api/ApiProductRepository';

export interface IProductRepository {
  getProducts(): Promise<Product[]>;
  getProductById(id: string): Promise<Product | null>;
  getProductsByCategory(categoryId: string): Promise<Product[]>;
  getFeaturedProducts(): Promise<Product[]>;
  getNewArrivals(): Promise<Product[]>;
  getTrendingProducts(): Promise<Product[]>;
  searchProducts(query: string): Promise<Product[]>;
  filterAndSortProducts(
    filters?: Partial<ProductFilters>,
    searchQuery?: string
  ): Promise<Product[]>;
  getPaginatedProducts(
    page: number,
    pageSize: number,
    filters?: Partial<ProductFilters>,
    searchQuery?: string
  ): Promise<PaginatedResult<Product>>;
}

export class ProductionProductRepository implements IProductRepository {
  async getProducts(): Promise<Product[]> {
    const res = await apiProductRepository.getProducts({ limit: 50 });
    return res.items;
  }

  async getProductById(id: string): Promise<Product | null> {
    return await apiProductRepository.getProductById(id);
  }

  async getProductsByCategory(categoryId: string): Promise<Product[]> {
    const catParam = (categoryId === 'cat_all' || categoryId === 'all') ? undefined : categoryId;
    const res = await apiProductRepository.getProducts({ category: catParam, limit: 50 });
    return res.items;
  }

  async getFeaturedProducts(): Promise<Product[]> {
    return await apiProductRepository.getFeaturedProducts();
  }

  async getNewArrivals(): Promise<Product[]> {
    return await apiProductRepository.getNewArrivals();
  }

  async getTrendingProducts(): Promise<Product[]> {
    return this.getFeaturedProducts();
  }

  async searchProducts(query: string): Promise<Product[]> {
    if (!query.trim()) return [];
    const res = await apiProductRepository.getProducts({ search: query, limit: 20 });
    return res.items;
  }

  async filterAndSortProducts(
    filters?: Partial<ProductFilters>,
    searchQuery?: string
  ): Promise<Product[]> {
    const cat = filters?.categoryIds?.[0] !== 'cat_all' ? filters?.categoryIds?.[0] : undefined;
    const res = await apiProductRepository.getProducts({
      search: searchQuery,
      category: cat,
      limit: 50,
    });
    return res.items;
  }

  async getPaginatedProducts(
    page: number = 1,
    pageSize: number = 12,
    filters?: Partial<ProductFilters>,
    searchQuery?: string
  ): Promise<PaginatedResult<Product>> {
    const cat = filters?.categoryIds?.[0] !== 'cat_all' ? filters?.categoryIds?.[0] : undefined;
    const res = await apiProductRepository.getProducts({
      page,
      limit: pageSize,
      search: searchQuery,
      category: cat,
    });

    return {
      data: res.items,
      page,
      pageSize,
      total: res.total,
      hasMore: page * pageSize < res.total,
    };
  }
}

export const productRepository = new ProductionProductRepository();
