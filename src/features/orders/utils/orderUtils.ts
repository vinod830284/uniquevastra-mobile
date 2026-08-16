import { OrderStatus } from '../types';
import { colors } from '@/theme';

export interface TrackingStep {
  status: OrderStatus;
  label: string;
  description: string;
  date?: string;
  completed: boolean;
  active: boolean;
}

export const getOrderStatusColor = (status: OrderStatus) => {
  switch (status) {
    case 'Delivered':
      return { bg: colors.successLight, text: colors.success };
    case 'Cancelled':
      return { bg: colors.errorLight, text: colors.error };
    case 'Out for Delivery':
    case 'Shipped':
      return { bg: colors.accentLight, text: colors.accent };
    case 'Processing':
    case 'Confirmed':
    default:
      return { bg: colors.gray100, text: colors.primary };
  }
};

export const getStatusTimelineSteps = (
  status: OrderStatus,
  orderDate: string = 'Today',
  estimatedDeliveryDate: string = '3–5 Days'
): TrackingStep[] => {
  if (status === 'Cancelled') {
    return [
      {
        status: 'Confirmed',
        label: 'Order Placed',
        description: `Order received on ${orderDate}`,
        completed: true,
        active: false,
      },
      {
        status: 'Cancelled',
        label: 'Order Cancelled',
        description: 'Order was cancelled as requested',
        completed: true,
        active: true,
      },
    ];
  }

  const orderOfStatuses: OrderStatus[] = [
    'Confirmed',
    'Processing',
    'Shipped',
    'Out for Delivery',
    'Delivered',
  ];

  const currentIdx = orderOfStatuses.indexOf(status);

  return [
    {
      status: 'Confirmed',
      label: 'Order Placed',
      description: `Order placed on ${orderDate}`,
      completed: currentIdx >= 0,
      active: currentIdx === 0,
    },
    {
      status: 'Processing',
      label: 'Order Processing',
      description: 'Apparel packed and quality checked at warehouse',
      completed: currentIdx >= 1,
      active: currentIdx === 1,
    },
    {
      status: 'Shipped',
      label: 'Shipped with Courier',
      description: 'Handed over to priority logistics team',
      completed: currentIdx >= 2,
      active: currentIdx === 2,
    },
    {
      status: 'Out for Delivery',
      label: 'Out for Delivery',
      description: 'Delivery executive is en route to your destination',
      completed: currentIdx >= 3,
      active: currentIdx === 3,
    },
    {
      status: 'Delivered',
      label: 'Delivered',
      description: `Estimated / Delivered date: ${estimatedDeliveryDate}`,
      completed: currentIdx >= 4,
      active: currentIdx === 4,
    },
  ];
};
