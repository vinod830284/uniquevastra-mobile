import { useCallback, useMemo, useState } from 'react';
import { useOrderStore } from '../store/orderStore';
import { OrderStatus } from '../types';

export type OrderFilterTab = 'All' | OrderStatus;

export const useOrders = () => {
  const orders = useOrderStore((state) => state.orders);
  const hydrated = useOrderStore((state) => state.hydrated);
  const [selectedFilter, setSelectedFilter] = useState<OrderFilterTab>('All');
  const [refreshing, setRefreshing] = useState<boolean>(false);

  const filteredOrders = useMemo(() => {
    if (selectedFilter === 'All') return orders;
    return orders.filter((o) => o.status === selectedFilter);
  }, [orders, selectedFilter]);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    await useOrderStore.getState().hydrate();
    setRefreshing(false);
  }, []);

  return {
    orders,
    filteredOrders,
    selectedFilter,
    setSelectedFilter,
    loading: !hydrated,
    refreshing,
    refresh,
  };
};
