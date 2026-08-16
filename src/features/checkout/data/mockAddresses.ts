import { Address, DeliveryOption } from '../types';

export const MOCK_ADDRESSES: Address[] = [
  {
    id: 'addr_001',
    fullName: 'Vinod Kumar',
    phoneNumber: '9876543210',
    addressLine1: 'House No. 1042, Sector 17',
    addressLine2: 'Near Bridge Market',
    city: 'Chandigarh',
    state: 'Punjab',
    postalCode: '160017',
    landmark: 'Opposite Plaza Cinema',
    addressType: 'Home',
    isDefault: true,
  },
  {
    id: 'addr_002',
    fullName: 'Vinod Kumar (Office)',
    phoneNumber: '9876543210',
    addressLine1: 'IT Park Phase 1, Tower B',
    addressLine2: '5th Floor, Suite 502',
    city: 'Chandigarh',
    state: 'Punjab',
    postalCode: '160101',
    landmark: 'Near DLF Building',
    addressType: 'Work',
    isDefault: false,
  },
];

export const MOCK_DELIVERY_OPTIONS: DeliveryOption[] = [
  {
    id: 'del_standard',
    title: 'Standard Delivery',
    description: 'Delivered via Express Surface',
    price: 0,
    estimatedDelivery: '3–5 Business Days',
    isDefault: true,
  },
  {
    id: 'del_express',
    title: 'Express Priority Air',
    description: 'Guaranteed 24-48 hour delivery',
    price: 99,
    estimatedDelivery: '1–2 Business Days',
    isDefault: false,
  },
];
