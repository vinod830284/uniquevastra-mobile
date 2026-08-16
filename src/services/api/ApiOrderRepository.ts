import { httpClient } from '@/core/api/httpClient';
import { Order, OrderStatus } from '@/shared/types/models';

export class ApiOrderRepository {
  private mapBackendToFrontendOrder(backendOrder: any): Order {
    const statusMap: Record<string, OrderStatus> = {
      PENDING: 'Pending',
      CONFIRMED: 'Confirmed',
      PROCESSING: 'Processing',
      SHIPPED: 'Shipped',
      OUT_FOR_DELIVERY: 'Out for Delivery',
      DELIVERED: 'Delivered',
      CANCELLED: 'Cancelled',
      RETURNED: 'Returned',
    };

    const status = statusMap[backendOrder.status] || 'Confirmed';

    const items = (backendOrder.items || []).map((i: any) => ({
      id: i.id,
      productId: i.productId,
      productName: i.productName,
      productImage: i.imageUrl || 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800',
      size: i.size,
      color: i.color,
      price: Number(i.unitPrice),
      quantity: i.quantity,
    }));

    const mappedAddress = backendOrder.address
      ? {
          id: backendOrder.address.id || 'addr_order',
          fullName: backendOrder.address.name || backendOrder.user?.name || '',
          phoneNumber: backendOrder.address.phone || '',
          streetAddress: backendOrder.address.addressLine1 || '',
          addressLine1: backendOrder.address.addressLine1 || '',
          apartment: backendOrder.address.addressLine2 || '',
          city: backendOrder.address.city || '',
          state: backendOrder.address.state || '',
          postalCode: backendOrder.address.postalCode || '',
          country: backendOrder.address.country || 'India',
          isDefault: false,
        }
      : undefined;

    return {
      id: backendOrder.id,
      orderNumber: backendOrder.orderNumber,
      orderDate: backendOrder.createdAt,
      estimatedDelivery: '3-5 Business Days',
      status,
      paymentStatus: backendOrder.paymentStatus || 'PENDING',
      statusHistory: backendOrder.statusHistory || [],
      items,
      shippingAddress: mappedAddress,
      address: mappedAddress,
      subtotal: Number(backendOrder.subtotal),
      discount: Number(backendOrder.discount || 0),
      deliveryCharge: Number(backendOrder.deliveryFee || 0),
      total: Number(backendOrder.total),
      trackingNumber: `UV-TRK-${(backendOrder.orderNumber || '').replace(/[^0-9]/g, '').slice(-8)}`,
      createdAt: backendOrder.createdAt,
    };
  }

  async getOrders(): Promise<Order[]> {
    const response = await httpClient.get('/orders');
    const items: any[] = Array.isArray(response) ? response : response.items || [];
    return items.map((o) => this.mapBackendToFrontendOrder(o));
  }

  async getOrderById(id: string): Promise<Order | null> {
    const response = await httpClient.get(`/orders/${id}`);
    return this.mapBackendToFrontendOrder(response);
  }

  async cancelOrder(id: string, reason?: string): Promise<Order> {
    const response = await httpClient.post(`/orders/${id}/cancel`, { reason });
    return this.mapBackendToFrontendOrder(response);
  }
}

export const apiOrderRepository = new ApiOrderRepository();
