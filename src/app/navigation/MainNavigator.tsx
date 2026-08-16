import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { BottomTabNavigator } from './BottomTabNavigator';
import { ScreenNames } from './screenNames';
import { MainStackParamList } from './types';
import { CartScreen } from '@/features/cart/screens/CartScreen';
import { AddAddressScreen } from '@/features/checkout/screens/AddAddressScreen';
import { AddressScreen } from '@/features/checkout/screens/AddressScreen';
import { CheckoutScreen } from '@/features/checkout/screens/CheckoutScreen';
import { OrderSuccessScreen } from '@/features/checkout/screens/OrderSuccessScreen';
import { PaymentScreen } from '@/features/checkout/screens/PaymentScreen';
import { DiscoveryScreen } from '@/features/discovery/screens/DiscoveryScreen';
import { SearchResultsScreen } from '@/features/discovery/screens/SearchResultsScreen';
import { SearchScreen } from '@/features/discovery/screens/SearchScreen';
import { NotificationsScreen } from '@/features/notifications/screens/NotificationsScreen';
import { OrderDetailsScreen } from '@/features/orders/screens/OrderDetailsScreen';
import { TrackOrderScreen } from '@/features/orders/screens/TrackOrderScreen';
import { EditProfileScreen } from '@/features/profile/screens/EditProfileScreen';
import { SettingsScreen } from '@/features/profile/screens/SettingsScreen';
import { FilterScreen } from '@/features/products/screens/FilterScreen';
import { ProductDetailsScreen } from '@/features/products/screens/ProductDetailsScreen';
import { ProductListScreen } from '@/features/products/screens/ProductListScreen';
import { CouponsScreen } from '@/features/promotions/screens/CouponsScreen';
import { OffersScreen } from '@/features/promotions/screens/OffersScreen';
import { ReviewsScreen } from '@/features/reviews/screens/ReviewsScreen';
import { WriteReviewScreen } from '@/features/reviews/screens/WriteReviewScreen';
import { HelpCenterScreen } from '@/features/support/screens/HelpCenterScreen';
import { PrivacyPolicyScreen } from '@/features/support/screens/PrivacyPolicyScreen';
import { TermsScreen } from '@/features/support/screens/TermsScreen';

import { WishlistScreen } from '@/features/wishlist/screens/WishlistScreen';

const Stack = createNativeStackNavigator<MainStackParamList>();

export const MainNavigator: React.FC = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen component={BottomTabNavigator} name={ScreenNames.MAIN_TABS} />
      <Stack.Screen component={WishlistScreen} name={ScreenNames.WISHLIST} />
      <Stack.Screen component={CartScreen} name={ScreenNames.CART} />
      <Stack.Screen component={ProductListScreen} name={ScreenNames.PRODUCT_LIST} />
      <Stack.Screen component={ProductDetailsScreen} name={ScreenNames.PRODUCT_DETAILS} />
      <Stack.Screen component={SearchScreen} name={ScreenNames.SEARCH} />
      <Stack.Screen component={SearchResultsScreen} name={ScreenNames.SEARCH_RESULTS} />
      <Stack.Screen component={DiscoveryScreen} name={ScreenNames.DISCOVERY} />
      <Stack.Screen
        component={FilterScreen}
        name={ScreenNames.FILTER}
        options={{
          presentation: 'formSheet',
          sheetGrabberVisible: true,
          sheetAllowedDetents: [0.55, 0.88],
          animation: 'slide_from_bottom',
        }}
      />
      <Stack.Screen component={CheckoutScreen} name={ScreenNames.CHECKOUT} />
      <Stack.Screen component={AddressScreen} name={ScreenNames.ADDRESS} />
      <Stack.Screen component={AddAddressScreen} name={ScreenNames.ADD_ADDRESS} />
      <Stack.Screen component={PaymentScreen} name={ScreenNames.PAYMENT} />
      <Stack.Screen component={OrderSuccessScreen} name={ScreenNames.ORDER_SUCCESS} />
      <Stack.Screen component={OrderDetailsScreen} name={ScreenNames.ORDER_DETAILS} />
      <Stack.Screen component={TrackOrderScreen} name={ScreenNames.TRACK_ORDER} />
      <Stack.Screen component={EditProfileScreen} name={ScreenNames.EDIT_PROFILE} />
      <Stack.Screen component={SettingsScreen} name={ScreenNames.SETTINGS} />
      <Stack.Screen component={NotificationsScreen} name={ScreenNames.NOTIFICATIONS} />
      <Stack.Screen component={HelpCenterScreen} name={ScreenNames.HELP_CENTER} />
      <Stack.Screen component={PrivacyPolicyScreen} name={ScreenNames.PRIVACY_POLICY} />
      <Stack.Screen component={TermsScreen} name={ScreenNames.TERMS} />
      <Stack.Screen component={ReviewsScreen} name={ScreenNames.REVIEWS} />
      <Stack.Screen component={WriteReviewScreen} name={ScreenNames.WRITE_REVIEW} />
      <Stack.Screen component={CouponsScreen} name={ScreenNames.COUPONS} />
      <Stack.Screen component={OffersScreen} name={ScreenNames.OFFERS} />
    </Stack.Navigator>
  );
};
