import { httpClient } from '@/core/api/httpClient';
import { Order } from '@/shared/types/models';

export interface CheckoutPreviewResponse {
  items: any[];
  subtotal: number;
  couponDiscount: number;
  deliveryFee: number;
  grandTotal: number;
  freeDeliveryThreshold: number;
  qualifiesForFreeDelivery: boolean;
}

export class ApiCheckoutRepository {
  async previewCheckout(addressId?: string, couponCode?: string): Promise<CheckoutPreviewResponse> {
    const payload = {
      addressId,
      couponCode,
    };

    const response = await httpClient.post('/checkout/preview', payload);
    return {
      items: response.items || [],
      subtotal: Number(response.subtotal || 0),
      couponDiscount: Number(response.couponDiscount || response.discount || 0),
      deliveryFee: Number(response.deliveryFee || 0),
      grandTotal: Number(response.grandTotal || response.total || 0),
      freeDeliveryThreshold: Number(response.freeDeliveryThreshold || 999),
      qualifiesForFreeDelivery: response.qualifiesForFreeDelivery ?? false,
    };
  }

  async createOrder(addressId: string, couponCode?: string, idempotencyKey?: string): Promise<Order> {
    const payload = {
      addressId,
      paymentMethod: 'CARD',
    };

    const headers: Record<string, string> = {};
    if (idempotencyKey) {
      headers['Idempotency-Key'] = idempotencyKey;
    }

    const response = await httpClient.post('/orders', payload, { headers });

    const items = (response.items || []).map((i: any) => ({
      id: i.id,
      productId: i.productId,
      productName: i.productName,
      productImage: i.imageUrl || 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800',
      size: i.size,
      color: i.color,
      price: Number(i.unitPrice),
      quantity: i.quantity,
    }));

    return {
      id: response.id,
      orderNumber: response.orderNumber,
      orderDate: response.createdAt,
      status: (response.status || 'PENDING') as any,
      items,
      subtotal: Number(response.subtotal),
      discount: Number(response.discount || 0),
      deliveryCharge: Number(response.deliveryFee || 0),
      total: Number(response.total),
      createdAt: response.createdAt,
    };
  }
}

export const apiCheckoutRepository = new ApiCheckoutRepository();
