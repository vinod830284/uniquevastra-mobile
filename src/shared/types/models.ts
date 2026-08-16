import { PricingSnapshot } from '@/domain/pricing/pricingTypes';

export interface Product {
  id: string;
  name: string;
  tagline?: string;
  description: string;
  price: number;
  discountPrice?: number;
  category: string;
  categoryId: string;
  sizes: string[];
  colors: {
    name: string;
    hex: string;
  }[];
  images: string[];
  rating: number;
  reviewCount: number;
  isNew?: boolean;
  isTrending?: boolean;
  isBestseller?: boolean;
  inStock: boolean;
  stockCount: number;
  sku: string;
  fabricDetails?: string;
  careInstructions?: string[];
  fit?: 'Regular' | 'Oversized' | 'Slim' | 'Boxy' | 'Relaxed';
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  itemCount: number;
  featured?: boolean;
}

export interface CartItem {
  id: string;
  product: Product;
  selectedSize: string;
  selectedColor: {
    name: string;
    hex: string;
  };
  quantity: number;
}

export interface WishlistItem {
  id: string;
  product: Product;
  addedAt: string;
}

export interface Address {
  id: string;
  fullName: string;
  phone?: string;
  phoneNumber: string;
  streetAddress?: string;
  addressLine1: string;
  addressLine2?: string;
  apartment?: string;
  landmark?: string;
  city: string;
  state: string;
  postalCode: string;
  country?: string;
  isDefault: boolean;
  type?: 'Home' | 'Work' | 'Other';
  addressType?: 'Home' | 'Work' | 'Other';
}

export type OrderStatus =
  | 'Confirmed'
  | 'Pending'
  | 'Processing'
  | 'Shipped'
  | 'Out for Delivery'
  | 'Delivered'
  | 'Cancelled'
  | 'Returned';

export interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  size: string;
  color: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  orderDate?: string;
  estimatedDelivery?: string;
  status: OrderStatus;
  items: OrderItem[] | any[];
  shippingAddress?: Address;
  address?: Address;
  deliveryOption?: any;
  paymentMethod?: any;
  subtotal: number;
  discount: number;
  deliveryCharge?: number;
  shippingFee?: number;
  couponDiscount?: number;
  tax?: number;
  total: number;
  paymentStatus?: 'PENDING' | 'PAID' | 'FAILED' | string;
  statusHistory?: any[];
  trackingNumber?: string;
  createdAt?: string;
  estimatedDeliveryDate?: string;
  pricingSnapshot?: PricingSnapshot;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatarUrl?: string;
  addresses: Address[];
  createdAt: string;
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  comment: string;
  date: string;
  verifiedPurchase: boolean;
  images?: string[];
}

export interface Coupon {
  id: string;
  code: string;
  description: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minSpend?: number;
  expiresAt: string;
}

export interface FilterOptions {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  sizes?: string[];
  colors?: string[];
  rating?: number;
  inStockOnly?: boolean;
  fit?: string[];
}

export type SortOption =
  | 'featured'
  | 'newest'
  | 'price_low_high'
  | 'price_high_low'
  | 'rating';
