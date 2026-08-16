import { CartItem } from '../types';

export interface CartValidationResult {
  isValid: boolean;
  errors: string[];
  outOfStockItems: CartItem[];
  exceededStockItems: CartItem[];
}

export const generateCartItemId = (
  productId: string,
  size: string,
  colorName: string
): string => {
  const cleanColor = colorName.toLowerCase().replace(/\s+/g, '_');
  return `cart_${productId}_${size.toLowerCase()}_${cleanColor}`;
};

export const validateCart = (items: CartItem[]): CartValidationResult => {
  const errors: string[] = [];
  const outOfStockItems: CartItem[] = [];
  const exceededStockItems: CartItem[] = [];

  if (!items || items.length === 0) {
    return {
      isValid: false,
      errors: ['Your shopping bag is empty.'],
      outOfStockItems: [],
      exceededStockItems: [],
    };
  }

  items.forEach((item) => {
    const stock = item.product.stockCount || 10;
    const isAvailable = item.product.inStock !== false;

    if (!isAvailable || stock <= 0) {
      outOfStockItems.push(item);
      errors.push(`"${item.product.name}" (${item.selectedSize}) is currently out of stock.`);
    } else if (item.quantity > stock) {
      exceededStockItems.push(item);
      errors.push(
        `"${item.product.name}" (${item.selectedSize}) quantity exceeds available stock (${stock}).`
      );
    }
  });

  const isValid = errors.length === 0;

  return {
    isValid,
    errors,
    outOfStockItems,
    exceededStockItems,
  };
};
