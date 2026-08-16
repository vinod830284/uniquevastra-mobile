import { NavigatorScreenParams } from '@react-navigation/native';
import { Address } from '@/features/checkout/types';
import { ProductFilters } from '@/features/products/types';
import { Review } from '@/features/reviews/types';
import { Product } from '@/shared/types/models';

export type BottomTabParamList = {
  Home: undefined;
  Categories: undefined;
  Orders: undefined;
  Profile: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type MainStackParamList = {
  MainTabs: NavigatorScreenParams<BottomTabParamList>;
  WishlistScreen: undefined;
  CartScreen: undefined;
  ProductListScreen: {
    categoryId?: string;
    categoryName?: string;
    title?: string;
    filters?: Partial<ProductFilters>;
  };
  ProductDetailsScreen: { product?: Product; productId?: string };
  SearchScreen: { initialQuery?: string } | undefined;
  SearchResultsScreen: { query?: string; categoryId?: string };
  DiscoveryScreen: undefined;
  FilterScreen: {
    currentFilters: ProductFilters;
    initialTab?: 'filter' | 'sort';
    onApplyFilters?: (filters: ProductFilters) => void;
  };
  CheckoutScreen: undefined;
  AddressScreen: {
    onSelectAddress?: (address: Address) => void;
  } | undefined;
  AddAddressScreen: {
    initialAddress?: Address;
  } | undefined;
  PaymentScreen: {
    selectedMethod?: string;
    onSelectMethod?: (methodId: string) => void;
  } | undefined;
  OrderSuccessScreen: {
    orderId: string;
    orderNumber: string;
  };
  OrderDetailsScreen: {
    orderId: string;
  };
  TrackOrderScreen: {
    orderId: string;
  };
  EditProfileScreen: undefined;
  SettingsScreen: undefined;
  NotificationsScreen: undefined;
  HelpCenterScreen: undefined;
  PrivacyPolicyScreen: undefined;
  TermsScreen: undefined;
  ReviewsScreen: {
    productId: string;
  };
  WriteReviewScreen: {
    productId: string;
    initialReview?: Review;
  };
  CouponsScreen: undefined;
  OffersScreen: undefined;
};

export type RootStackParamList = {
  AuthStack: NavigatorScreenParams<AuthStackParamList>;
  MainStack: NavigatorScreenParams<MainStackParamList>;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
