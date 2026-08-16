import { Product } from '@/shared/types/models';

export interface DetailedProduct extends Product {
  availableSizes: string[];
  availableColors: { name: string; hex: string; available: boolean }[];
  sizeChart: { size: string; chest: string; length: string; shoulder: string }[];
  features: { id: string; title: string; subtitle: string; iconName: string }[];
  deliveryEstimateDays: number;
}

export const DETAILED_PRODUCTS_MAP: Record<string, DetailedProduct> = {
  uv_001: {
    id: 'uv_001',
    name: 'Oversized Shadow Tee',
    tagline: '240 GSM Organic French Terry Cotton',
    description:
      'Engineered for maximum street aesthetic and architectural drape. Crafted from premium 240 GSM organic combed cotton with dropped shoulders and reinforced twin-needle stitching.',
    price: 999,
    discountPrice: 799,
    category: 'Oversized',
    categoryId: 'cat_oversized',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    availableSizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Black', hex: '#111111' },
      { name: 'White', hex: '#FFFFFF' },
    ],
    availableColors: [
      { name: 'Black', hex: '#111111', available: true },
      { name: 'White', hex: '#FFFFFF', available: true },
      { name: 'Washed Olive', hex: '#4B5320', available: false },
    ],
    images: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=1000&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=1000&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=1000&auto=format&fit=crop&q=80',
    ],
    rating: 4.8,
    reviewCount: 184,
    isNew: true,
    isTrending: true,
    isBestseller: true,
    inStock: true,
    stockCount: 42,
    sku: 'UV-TSH-001',
    fabricDetails: '100% Organic French Terry Combed Cotton (240 GSM)',
    careInstructions: [
      'Machine wash cold gentle cycle',
      'Wash inside out with like dark colors',
      'Do not tumble dry or bleach',
      'Iron low heat on reverse side',
    ],
    fit: 'Oversized',
    sizeChart: [
      { size: 'S', chest: '42 in', length: '28 in', shoulder: '20 in' },
      { size: 'M', chest: '44 in', length: '29 in', shoulder: '21 in' },
      { size: 'L', chest: '46 in', length: '30 in', shoulder: '22 in' },
      { size: 'XL', chest: '48 in', length: '31 in', shoulder: '23 in' },
      { size: 'XXL', chest: '50 in', length: '32 in', shoulder: '24 in' },
    ],
    features: [
      { id: 'f1', title: '240 GSM Heavy Cotton', subtitle: 'Ultra-durable, premium weight', iconName: 'Shirt' },
      { id: 'f2', title: 'Architectural Oversized Fit', subtitle: 'Dropped shoulder silhouette', iconName: 'Maximize2' },
      { id: 'f3', title: '7-Day Easy Exchange', subtitle: 'Hassle-free size replacement', iconName: 'RotateCcw' },
      { id: 'f4', title: 'Express Delivery', subtitle: 'Dispatched within 24 hours', iconName: 'Truck' },
    ],
    deliveryEstimateDays: 3,
  },
};

export const getMockDetailedProduct = (id: string): DetailedProduct => {
  if (DETAILED_PRODUCTS_MAP[id]) {
    return DETAILED_PRODUCTS_MAP[id];
  }
  // Fallback template generator for any catalog ID
  return {
    id,
    name: 'UniqueVastra Luxury Apparel',
    tagline: '240 GSM Premium Streetwear Edition',
    description:
      'Crafted from luxury heavyweight cotton with custom hand-finished trims and signature dropped shoulders.',
    price: 1199,
    discountPrice: 899,
    category: 'Streetwear',
    categoryId: 'cat_streetwear',
    sizes: ['S', 'M', 'L', 'XL'],
    availableSizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Black', hex: '#111111' },
      { name: 'White', hex: '#FFFFFF' },
    ],
    availableColors: [
      { name: 'Black', hex: '#111111', available: true },
      { name: 'White', hex: '#FFFFFF', available: true },
    ],
    images: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=1000&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=1000&auto=format&fit=crop&q=80',
    ],
    rating: 4.7,
    reviewCount: 112,
    isNew: true,
    isTrending: true,
    isBestseller: false,
    inStock: true,
    stockCount: 30,
    sku: `UV-DET-${id}`,
    fabricDetails: '100% Organic Combed Cotton',
    careInstructions: [
      'Machine wash cool inside out',
      'Do not bleach or tumble dry',
    ],
    fit: 'Oversized',
    sizeChart: [
      { size: 'S', chest: '42 in', length: '28 in', shoulder: '20 in' },
      { size: 'M', chest: '44 in', length: '29 in', shoulder: '21 in' },
      { size: 'L', chest: '46 in', length: '30 in', shoulder: '22 in' },
      { size: 'XL', chest: '48 in', length: '31 in', shoulder: '23 in' },
    ],
    features: [
      { id: 'f1', title: 'Premium Fabric', subtitle: 'Ultra-durable combed cotton', iconName: 'Shirt' },
      { id: 'f2', title: 'Oversized Silhouette', subtitle: 'Relaxed modern fit', iconName: 'Maximize2' },
    ],
    deliveryEstimateDays: 3,
  };
};
