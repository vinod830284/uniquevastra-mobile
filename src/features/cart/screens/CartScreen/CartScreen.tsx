import React from 'react';
import { FlatList, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { styles } from './CartScreen.styles';
import { CartFooter } from '../../components/CartFooter';
import { CartItem } from '../../components/CartItem';
import { CartSummary } from '../../components/CartSummary';
import { EmptyCart } from '../../components/EmptyCart';
import { useCart } from '../../hooks/useCart';
import { CartItem as CartItemType } from '../../types';
import { validateCart } from '../../utils/cartUtils';
import { MainStackParamList } from '@/app/navigation/types';
import { calculateCartPricing } from '@/domain/pricing/pricingEngine';
import { CouponInput } from '@/features/promotions/components/CouponInput';
import { CouponStatus } from '@/features/promotions/components/CouponStatus';
import { FreeDeliveryBanner } from '@/features/promotions/components/FreeDeliveryBanner';
import { useCoupons } from '@/features/promotions/hooks/useCoupons';
import { AppHeader } from '@/shared/components/AppHeader/AppHeader';
import { AppScreen } from '@/shared/components/AppScreen/AppScreen';
import { AppText } from '@/shared/components/AppText/AppText';
import { Product } from '@/shared/types/models';
import { colors } from '@/theme';

type NavigationProp = NativeStackNavigationProp<MainStackParamList>;

export const CartScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const {
    items,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
  } = useCart();

  const { appliedCoupon, applyCode, removeCoupon } = useCoupons(items);

  // Validate Cart Stock & Variant Identity
  const validation = validateCart(items);

  // Unified Centralized Pricing Engine Calculation
  const pricing = calculateCartPricing(items, appliedCoupon);

  const handleProductPress = (product: Product) => {
    navigation.navigate('ProductDetailsScreen', { product });
  };

  const handleStartShopping = () => {
    navigation.navigate('MainTabs', { screen: 'Home' });
  };

  const handleCheckout = () => {
    if (validation.isValid) {
      navigation.navigate('CheckoutScreen');
    }
  };

  if (items.length === 0) {
    return (
      <AppScreen edges={['top', 'left', 'right']}>
        <AppHeader
          showBack
          showCart={false}
          title="Shopping Bag"
          onBackPress={() => navigation.goBack()}
        />
        <EmptyCart onStartShopping={handleStartShopping} />
      </AppScreen>
    );
  }

  return (
    <AppScreen edges={['top', 'left', 'right']}>
      <AppHeader
        showBack
        showCart={false}
        title={`Shopping Bag (${items.reduce((acc, i) => acc + i.quantity, 0)})`}
        onBackPress={() => navigation.goBack()}
      />

      <FlatList
        ListFooterComponent={
          <View style={styles.footerContent}>
            {/* Free Delivery Progress Banner */}
            <FreeDeliveryBanner
              amountNeeded={pricing.amountNeededForFreeDelivery}
              isFreeDelivery={pricing.isFreeDelivery}
              subtotal={pricing.subtotal}
            />

            {/* Validation Warnings */}
            {!validation.isValid && (
              <View style={styles.warningBanner}>
                {validation.errors.map((err, idx) => (
                  <AppText key={idx} color={colors.error} variant="caption" weight="700">
                    ⚠️ {err}
                  </AppText>
                ))}
              </View>
            )}

            {/* Active Coupon Status or Input */}
            {appliedCoupon && pricing.isCouponValid ? (
              <CouponStatus
                coupon={appliedCoupon}
                discountAmount={pricing.couponDiscount}
                onRemove={removeCoupon}
              />
            ) : (
              <CouponInput
                onApplyCode={applyCode}
                onOpenCouponsList={() => navigation.navigate('CouponsScreen')}
              />
            )}

            <CartSummary calculations={{
              subtotal: pricing.baseSubtotal,
              totalDiscount: pricing.productDiscount,
              couponDiscount: pricing.couponDiscount,
              deliveryCharge: pricing.deliveryFee,
              grandTotal: pricing.total,
              itemCount: items.reduce((acc, i) => acc + i.quantity, 0),
            }} />
          </View>
        }
        contentContainerStyle={styles.listContent}
        data={items}
        keyExtractor={(item: CartItemType) => item.id}
        renderItem={({ item }: { item: CartItemType }) => (
          <CartItem
            item={item}
            onDecrease={() => decreaseQuantity(item.id)}
            onIncrease={() => increaseQuantity(item.id)}
            onPressProduct={() => handleProductPress(item.product)}
            onRemove={() => removeItem(item.id)}
          />
        )}
      />

      <CartFooter
        grandTotal={pricing.total}
        onCheckout={handleCheckout}
      />
    </AppScreen>
  );
};
