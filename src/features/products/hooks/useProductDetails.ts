import { useCallback, useEffect, useState } from 'react';
import { productRepository } from '../services/productRepository';
import { Product } from '@/shared/types/models';

export interface DetailedProduct extends Product {
  availableSizes?: string[];
  availableColors?: { name: string; hex: string; available?: boolean }[];
  sizeChart?: { size: string; chest: string; length: string; shoulder: string }[];
  features?: { id: string; title: string; subtitle: string; iconName: string }[];
  deliveryEstimateDays?: number;
}

export const useProductDetails = (productId?: string) => {
  const [product, setProduct] = useState<DetailedProduct | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProduct = useCallback(async () => {
    if (!productId) {
      setLoading(false);
      setError('Product ID not found.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const repoProduct = await productRepository.getProductById(productId);
      if (repoProduct) {
        setProduct({
          ...repoProduct,
          deliveryEstimateDays: 3,
          features: [
            { id: '1', title: 'Fit', subtitle: repoProduct.fit || 'Oversized Fit', iconName: 'Shirt' },
            { id: '2', title: 'Fabric', subtitle: repoProduct.fabricDetails || '100% Combed Cotton', iconName: 'Feather' },
            { id: '3', title: 'Quality', subtitle: 'Heavyweight 240 GSM', iconName: 'Award' },
            { id: '4', title: 'Care', subtitle: 'Machine wash cold inside out', iconName: 'RefreshCw' },
          ],
          sizeChart: [
            { size: 'S', chest: '40"', length: '28"', shoulder: '18"' },
            { size: 'M', chest: '42"', length: '29"', shoulder: '19"' },
            { size: 'L', chest: '44"', length: '30"', shoulder: '20"' },
            { size: 'XL', chest: '46"', length: '31"', shoulder: '21"' },
          ],
          availableColors: repoProduct.colors.map((c) => ({ ...c, available: true })),
          availableSizes: repoProduct.sizes,
        });
      } else {
        setError('Product not found.');
      }
    } catch (e: any) {
      setError(e?.message || 'Unable to load product details. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [productId]);

  useEffect(() => {
    fetchProduct();
  }, [fetchProduct]);

  return {
    product,
    loading,
    error,
    retry: fetchProduct,
  };
};
