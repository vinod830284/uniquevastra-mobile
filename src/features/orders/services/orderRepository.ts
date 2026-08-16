import { Order, OrderStatus } from '../types';
import { useOrderStore } from '../store/orderStore';

export interface IOrderRepository {
  getOrders(): Promise<Order[]>;
  getOrderById(orderId: string): Promise<Order | null>;
  cancelOrder(orderId: string): Promise<boolean>;
}

export class MockOrderRepository implements IOrderRepository {
  async getOrders(): Promise<Order[]> {
    await this.delay(100);
    return useOrderStore.getState().getOrders();
  }

  async getOrderById(orderId: string): Promise<Order | null> {
    await this.delay(50);
    return useOrderStore.getState().getOrderById(orderId);
  }

  async cancelOrder(orderId: string): Promise<boolean> {
    await this.delay(150);
    const store = useOrderStore.getState();
    const order = store.getOrderById(orderId);

    if (!order) return false;
    if (order.status === 'Shipped' || order.status === 'Out for Delivery' || order.status === 'Delivered') {
      return false;
    }

    const updatedOrders = store.orders.map((o) => {
      if (o.id === orderId || o.orderNumber === orderId) {
        return { ...o, status: 'Cancelled' as OrderStatus, estimatedDeliveryDate: 'Cancelled' };
      }
      return o;
    });

    useOrderStore.setState({ orders: updatedOrders });
    return true;
  }

  private delay(ms: number): Promise<void> {
    return new Promise<void>((resolve) => setTimeout(() => resolve(), ms));
  }
}

export const orderRepository = new MockOrderRepository();
