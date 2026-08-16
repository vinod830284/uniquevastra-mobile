import { useCallback, useState } from 'react';
import { DetailedProduct } from '../hooks/useProductDetails';
import { CartItem } from '@/shared/types/models';

export const useProductSelection = (product: DetailedProduct | null) => {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<{
    name: string;
    hex: string;
  } | null>(null);
  const [quantity, setQuantity] = useState<number>(1);
  const [validationError, setValidationError] = useState<string | null>(null);

  const selectSize = useCallback((size: string) => {
    setSelectedSize(size);
    setValidationError(null);
  }, []);

  const selectColor = useCallback(
    (color: { name: string; hex: string }) => {
      setSelectedColor(color);
      setValidationError(null);
    },
    []
  );

  const increaseQuantity = useCallback(() => {
    const maxStock = product?.stockCount || 10;
    setQuantity((prev) => (prev < maxStock ? prev + 1 : prev));
  }, [product?.stockCount]);

  const decreaseQuantity = useCallback(() => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  }, []);

  const validateAndGetCartItem = useCallback((): CartItem | null => {
    if (!product) return null;

    if (product.sizes && product.sizes.length > 0 && !selectedSize) {
      setValidationError('Please select a size before adding to bag.');
      return null;
    }

    if (product.colors && product.colors.length > 0 && !selectedColor) {
      setValidationError('Please select a color option.');
      return null;
    }

    setValidationError(null);

    const size = selectedSize || 'M';
    const color = selectedColor || product.colors[0] || { name: 'Black', hex: '#111111' };

    return {
      id: `cart_${product.id}_${size}_${color.name}_${Date.now()}`,
      product,
      selectedSize: size,
      selectedColor: color,
      quantity,
    };
  }, [product, selectedSize, selectedColor, quantity]);

  return {
    selectedSize,
    selectedColor,
    quantity,
    validationError,
    selectSize,
    selectColor,
    increaseQuantity,
    decreaseQuantity,
    validateAndGetCartItem,
  };
};
