import { PaymentMethod } from '../types';

export const MOCK_PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: 'pay_upi',
    title: 'UPI (GPay, PhonePe, Paytm)',
    description: 'Instant zero-fee payment via any UPI application',
    iconName: 'Smartphone',
    isDefault: true,
  },
  {
    id: 'pay_card',
    title: 'Credit / Debit Card',
    description: 'Visa, Mastercard, RuPay & American Express',
    iconName: 'CreditCard',
    isDefault: false,
  },
  {
    id: 'pay_cod',
    title: 'Cash on Delivery (COD)',
    description: 'Pay cash or UPI upon delivery at your doorstep',
    iconName: 'Banknote',
    isDefault: false,
  },
];
