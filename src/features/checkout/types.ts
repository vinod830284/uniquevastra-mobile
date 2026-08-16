import { Address } from '@/shared/types/models';

export type AddressType = 'Home' | 'Work' | 'Other';
export type { Address };

export interface DeliveryOption {
  id: string;
  title: string;
  description: string;
  price: number;
  estimatedDelivery: string;
  isDefault?: boolean;
}

export interface PaymentMethod {
  id: string;
  title: string;
  description: string;
  iconName: 'Smartphone' | 'CreditCard' | 'Banknote' | 'Building';
  isDefault?: boolean;
}
