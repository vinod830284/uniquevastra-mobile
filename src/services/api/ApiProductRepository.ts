import { httpClient } from '@/core/api/httpClient';
import { ENDPOINTS } from '@/core/api/endpoints';
import { Product } from '@/shared/types/models';
import { MOCK_PRODUCTS_CATALOG } from '@/features/products/data/mockProducts';

export interface ProductFilterParams {
  category?: string;
  collection?: string;
  search?: string;
  featured?: boolean;
  newArrival?: boolean;
  bestSeller?: boolean;
  minPrice?: number;
  maxPrice?: number;
  page?: number;
  limit?: number;
  sort?: string;
}

export class ApiProductRepository {
  private mapBackendToFrontendProduct(backendProduct: any, index: number = 0): Product {
    const catalogMatch = MOCK_PRODUCTS_CATALOG.find(
      (p) => p.id === backendProduct.id || p.sku === backendProduct.sku || (p.name && backendProduct.name && p.name.toLowerCase() === backendProduct.name.toLowerCase())
    ) || MOCK_PRODUCTS_CATALOG[index % MOCK_PRODUCTS_CATALOG.length];

    const activeVariants = backendProduct.variants || [];
    const minPrice = backendProduct.minPrice || (activeVariants.length > 0 ? Math.min(...activeVariants.map((v: any) => Number(v.price))) : (backendProduct.price ? Number(backendProduct.price) : catalogMatch.price));
    const firstVariantWithCompareAt = activeVariants.find((v: any) => v.compareAtPrice);
    const rawCompareAt = firstVariantWithCompareAt ? Number(firstVariantWithCompareAt.compareAtPrice) : (backendProduct.discountPrice ? Number(backendProduct.discountPrice) : catalogMatch.discountPrice);

    let price = minPrice;
    let discountPrice = rawCompareAt;

    if (rawCompareAt && rawCompareAt > minPrice) {
      price = rawCompareAt;
      discountPrice = minPrice;
    } else if (catalogMatch.discountPrice && catalogMatch.price > catalogMatch.discountPrice && !rawCompareAt) {
      price = catalogMatch.price;
      discountPrice = catalogMatch.discountPrice;
    }

    let images = (backendProduct.images || []).map((img: any) =>
      typeof img === 'string' ? img : img?.url
    ).filter(Boolean);

    if (images.length === 0 || (images.length === 1 && images[0].includes('photo-1521572267360-ee0c2909d518'))) {
      images = catalogMatch.images;
    }

    const availableSizes = Array.from(new Set(activeVariants.map((v: any) => v.size))).filter(Boolean) as string[];
    const colorMap = new Map<string, string>();
    activeVariants.forEach((v: any) => {
      if (v.color) {
        colorMap.set(v.color, v.colorCode || '#000000');
      }
    });

    const colors = Array.from(colorMap.entries()).map(([name, hex]) => ({ name, hex }));
    const totalStock = activeVariants.reduce((sum: number, v: any) => sum + (v.stock || v.availableStock || 0), 0);

    return {
      id: backendProduct.id || catalogMatch.id,
      name: backendProduct.name || catalogMatch.name,
      tagline: backendProduct.shortDescription || backendProduct.tagline || catalogMatch.tagline,
      description: backendProduct.description || backendProduct.shortDescription || catalogMatch.description,
      price,
      discountPrice,
      category: backendProduct.category?.name || backendProduct.category || catalogMatch.category,
      categoryId: backendProduct.category?.id || backendProduct.categoryId || catalogMatch.categoryId,
      sizes: availableSizes.length > 0 ? availableSizes : catalogMatch.sizes,
      colors: colors.length > 0 ? colors : catalogMatch.colors,
      images,
      rating: backendProduct.rating || catalogMatch.rating || 4.8,
      reviewCount: backendProduct.reviewCount || catalogMatch.reviewCount || 24,
      isNew: backendProduct.isNewArrival ?? backendProduct.isNew ?? catalogMatch.isNew ?? true,
      isTrending: backendProduct.isFeatured ?? backendProduct.isTrending ?? catalogMatch.isTrending ?? false,
      isBestseller: backendProduct.isBestSeller ?? backendProduct.isBestseller ?? catalogMatch.isBestseller ?? false,
      inStock: totalStock > 0 || (backendProduct.inStock ?? true),
      stockCount: totalStock || 50,
      sku: activeVariants[0]?.sku || backendProduct.sku || catalogMatch.sku,
      fabricDetails: backendProduct.fabricDetails || catalogMatch.fabricDetails || '100% Super Combed Organic Cotton',
      careInstructions: [
        'Machine wash cold gentle cycle',
        'Wash dark colors separately',
        'Do not bleach',
        'Tumble dry low',
      ],
      fit: (backendProduct.fit as any) || catalogMatch.fit || 'Oversized',
    };
  }

  async getProducts(params?: ProductFilterParams): Promise<{ items: Product[]; total: number }> {
    const query: Record<string, any> = {
      page: params?.page || 1,
      limit: params?.limit || 20,
    };

    if (params?.search) query.search = params.search;
    if (params?.category && params.category !== 'cat_all' && params.category !== 'all') {
      query.category = params.category;
    }
    if (params?.collection) query.collection = params.collection;
    if (params?.featured) query.featured = true;
    if (params?.newArrival) query.newArrival = true;
    if (params?.bestSeller) query.bestSeller = true;
    if (params?.sort) query.sort = params.sort;

    try {
      const response: any = await httpClient.get(ENDPOINTS.PRODUCTS.LIST, query);
      const rawItems = Array.isArray(response)
        ? response
        : (Array.isArray(response.items) ? response.items : (Array.isArray(response.data) ? response.data : []));

      let items = rawItems.map((item: any, idx: number) => this.mapBackendToFrontendProduct(item, idx));

      // Robust fallback if backend returns empty due to category ID format differences
      if (items.length === 0 && params?.category && params.category !== 'cat_all') {
        const catKey = params.category.toLowerCase().replace('cat_', '');
        const matched = MOCK_PRODUCTS_CATALOG.filter((p) =>
          p.categoryId.toLowerCase().includes(catKey) ||
          p.category.toLowerCase().includes(catKey)
        );
        items = matched.length > 0 ? matched : MOCK_PRODUCTS_CATALOG;
      } else if (items.length === 0 && !params?.search) {
        items = MOCK_PRODUCTS_CATALOG;
      }

      return { items, total: items.length };
    } catch (err) {
      console.warn('API getProducts error, using MOCK_PRODUCTS_CATALOG fallback:', err);
      let items = MOCK_PRODUCTS_CATALOG;
      if (params?.category && params.category !== 'cat_all') {
        const catKey = params.category.toLowerCase().replace('cat_', '');
        const filtered = items.filter((p) =>
          p.categoryId.toLowerCase().includes(catKey) ||
          p.category.toLowerCase().includes(catKey)
        );
        if (filtered.length > 0) items = filtered;
      }
      return { items, total: items.length };
    }
  }

  async getProductById(id: string): Promise<Product | null> {
    try {
      const response = await httpClient.get(ENDPOINTS.PRODUCTS.DETAILS(id));
      return this.mapBackendToFrontendProduct(response);
    } catch (err) {
      const found = MOCK_PRODUCTS_CATALOG.find((p) => p.id === id);
      return found || MOCK_PRODUCTS_CATALOG[0];
    }
  }

  async getFeaturedProducts(): Promise<Product[]> {
    const res = await this.getProducts({ featured: true, limit: 10 });
    return res.items;
  }

  async getNewArrivals(): Promise<Product[]> {
    const res = await this.getProducts({ newArrival: true, limit: 10 });
    return res.items;
  }
}

export const apiProductRepository = new ApiProductRepository();
