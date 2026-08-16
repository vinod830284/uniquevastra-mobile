import { httpClient } from '@/core/api/httpClient';
import { ENDPOINTS } from '@/core/api/endpoints';
import { CartItem, Product } from '@/shared/types/models';

export interface CartResponse {
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  freeDeliveryThreshold: number;
  total: number;
  totalQuantity: number;
  hasUnavailableItems: boolean;
}

export class ApiCartRepository {
  private mapBackendCartItemToFrontend(item: any): CartItem {
    const variant = item.variant;
    const productData = variant?.product;

    const images = (productData?.images || []).map((img: any) =>
      typeof img === 'string' ? img : img.url || 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800'
    );
    if (images.length === 0) {
      images.push('https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800');
    }

    const frontendProduct: Product = {
      id: productData?.id || item.productId || 'prod_001',
      name: item.productName || productData?.name || 'Product Item',
      tagline: productData?.shortDescription || 'UniqueVastra Exclusive',
      description: productData?.description || '',
      price: Number(item.unitPrice || variant?.price || 0),
      discountPrice: item.compareAtPrice ? Number(item.compareAtPrice) : undefined,
      category: productData?.category?.name || 'Clothing',
      categoryId: productData?.categoryId || '',
      sizes: [item.size || variant?.size || 'M'],
      colors: [{ name: item.color || variant?.color || 'Black', hex: item.colorCode || variant?.colorCode || '#000000' }],
      images,
      rating: 4.8,
      reviewCount: 15,
      inStock: item.inStock ?? ((item.availableStock ?? variant?.availableStock ?? 10) > 0),
      stockCount: item.availableStock ?? variant?.availableStock ?? 10,
      sku: variant?.sku || '',
    };

    return {
      id: item.id || item.variantId,
      product: frontendProduct,
      selectedSize: item.size || variant?.size || 'M',
      selectedColor: {
        name: item.color || variant?.color || 'Black',
        hex: item.colorCode || variant?.colorCode || '#000000',
      },
      quantity: item.quantity,
    };
  }

  async getCart(): Promise<CartResponse> {
    const response = await httpClient.get(ENDPOINTS.CART.GET);
    const rawItems = response.items || [];
    const items = rawItems.map((i: any) => this.mapBackendCartItemToFrontend(i));
    const subtotal = Number(response.subtotal || 0);
    const deliveryFee = Number(response.deliveryFee || 0);
    const freeDeliveryThreshold = Number(response.freeDeliveryThreshold || 999);
    const total = Number(response.total || subtotal + deliveryFee);
    const totalQuantity = items.reduce((sum: number, i: CartItem) => sum + i.quantity, 0);
    const hasUnavailableItems = Boolean(response.hasUnavailableItems);

    return {
      items,
      subtotal,
      deliveryFee,
      freeDeliveryThreshold,
      total,
      totalQuantity,
      hasUnavailableItems,
    };
  }

  async addItem(variantId: string, quantity: number = 1): Promise<CartResponse> {
    await httpClient.post(ENDPOINTS.CART.ADD, { variantId, quantity });
    return this.getCart();
  }

  async updateItem(itemId: string, quantity: number): Promise<CartResponse> {
    await httpClient.patch(ENDPOINTS.CART.UPDATE(itemId), { quantity });
    return this.getCart();
  }

  async removeItem(itemId: string): Promise<CartResponse> {
    await httpClient.delete(ENDPOINTS.CART.REMOVE(itemId));
    return this.getCart();
  }

  async clearCart(): Promise<void> {
    await httpClient.delete(ENDPOINTS.CART.CLEAR);
  }
}

export const apiCartRepository = new ApiCartRepository();
