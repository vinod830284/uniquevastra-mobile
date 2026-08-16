import { useCallback, useMemo, useState } from 'react';
import { orderRepository } from '../services/orderRepository';
import { useOrderStore } from '../store/orderStore';
import { getStatusTimelineSteps } from '../utils/orderUtils';
import { useCartStore } from '@/store';

export const useOrderDetails = (orderId?: string) => {
  const orders = useOrderStore((state) => state.orders);
  const cancelOrderInStore = useOrderStore((state) => state.cancelOrder);
  const addItemToCart = useCartStore((state) => state.addItem);

  const [loading, setLoading] = useState<boolean>(false);
  const [cancelling, setCancelling] = useState<boolean>(false);

  const order = useMemo(() => {
    if (!orderId) return null;
    return orders.find((o) => o.id === orderId || o.orderNumber === orderId) || null;
  }, [orders, orderId]);

  const timelineSteps = useMemo(() => {
    if (!order) return [];
    return getStatusTimelineSteps(
      order.status,
      order.createdAt,
      order.estimatedDeliveryDate
    );
  }, [order]);

  const cancelOrder = useCallback(async (): Promise<boolean> => {
    if (!order) return false;
    setCancelling(true);
    try {
      const ok = await cancelOrderInStore(order.id);
      setCancelling(false);
      return ok;
    } catch (e) {
      setCancelling(false);
      return false;
    }
  }, [order, cancelOrderInStore]);

  const reorder = useCallback((): number => {
    if (!order || !order.items) return 0;
    let addedCount = 0;

    order.items.forEach((item) => {
      if (item.product && item.product.inStock) {
        addItemToCart(
          item.product,
          item.selectedSize,
          item.selectedColor,
          item.quantity
        );
        addedCount++;
      }
    });

    return addedCount;
  }, [order, addItemToCart]);

  return {
    order,
    timelineSteps,
    loading,
    cancelling,
    cancelOrder,
    reorder,
  };
};
