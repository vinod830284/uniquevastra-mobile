import { PricingSnapshot } from '@/domain/pricing/pricingTypes';
import { Address, DeliveryOption, PaymentMethod } from '@/features/checkout/types';
import { CartItem } from '@/features/cart/types';
import { Order as CoreOrder, OrderStatus } from '@/shared/types/models';

export type { OrderStatus };

export interface Order {
  id: string;
  orderNumber: string;
  items: CartItem[];
  address: Address;
  deliveryOption: DeliveryOption;
  paymentMethod: PaymentMethod;
  subtotal: number;
  discount: number;
  deliveryCharge: number;
  couponDiscount: number;
  total: number;
  status: OrderStatus;
  createdAt: string;
  estimatedDeliveryDate: string;
  pricingSnapshot?: PricingSnapshot;
}

export interface OrderStoreState {
  orders: Order[];
  hydrated: boolean;

  // Actions
  hydrate: () => Promise<void>;
  createOrder: (
    items: CartItem[],
    address: Address,
    deliveryOption: DeliveryOption,
    paymentMethod: PaymentMethod,
    subtotal: number,
    discount: number,
    deliveryCharge: number,
    couponDiscount: number,
    total: number,
    pricingSnapshot?: PricingSnapshot
  ) => Promise<Order>;
  getOrders: () => Order[];
  getOrderById: (orderId: string) => Order | null;
  clearOrders: () => void;
}
