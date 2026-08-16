import React from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CreditCard, MapPin, Truck } from 'lucide-react-native';
import { styles } from './CheckoutScreen.styles';
import { AddressCard } from '../../components/AddressCard';
import { CheckoutItem } from '../../components/CheckoutItem';
import { CheckoutSummary } from '../../components/CheckoutSummary';
import { DeliveryOptionCard } from '../../components/DeliveryOptionCard';
import { PaymentMethodCard } from '../../components/PaymentMethodCard';
import { useCheckout } from '../../hooks/useCheckout';
import { Address, DeliveryOption } from '../../types';
import { MainStackParamList } from '@/app/navigation/types';
import { calculateCartPricing } from '@/domain/pricing/pricingEngine';
import { formatCurrency } from '@/domain/pricing/pricingUtils';
import { CouponInput } from '@/features/promotions/components/CouponInput';
import { CouponStatus } from '@/features/promotions/components/CouponStatus';
import { FreeDeliveryBanner } from '@/features/promotions/components/FreeDeliveryBanner';
import { useCoupons } from '@/features/promotions/hooks/useCoupons';
import { AppButton } from '@/shared/components/AppButton/AppButton';
import { AppHeader } from '@/shared/components/AppHeader/AppHeader';
import { AppScreen } from '@/shared/components/AppScreen/AppScreen';
import { AppText } from '@/shared/components/AppText/AppText';
import { EmptyState } from '@/shared/components/EmptyState/EmptyState';
import { useCartStore } from '@/store';
import { colors } from '@/theme';

type NavigationProp = NativeStackNavigationProp<MainStackParamList>;

export const CheckoutScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const cartItems = useCartStore((state) => state.items);

  const {
    selectedAddress,
    setSelectedAddress,
    selectedDelivery,
    setSelectedDelivery,
    selectedPayment,
    setSelectedPayment,
    placingOrder,
    orderError,
    placeOrder,
    deliveryOptions,
    paymentMethods,
  } = useCheckout();

  const { appliedCoupon, applyCode, removeCoupon } = useCoupons(cartItems);

  // Unified Centralized Domain Pricing Engine Calculation
  const pricing = calculateCartPricing(cartItems, appliedCoupon, {
    speed: selectedDelivery.id === 'express' ? 'express' : 'standard',
  });

  const handleSelectAddressNav = () => {
    navigation.navigate('AddressScreen', {
      onSelectAddress: (addr: Address) => setSelectedAddress(addr),
    });
  };

  const handleSelectPaymentNav = () => {
    navigation.navigate('PaymentScreen', {
      selectedMethod: selectedPayment.id,
      onSelectMethod: (methodId: string) => {
        const found = paymentMethods.find((m) => m.id === methodId);
        if (found) setSelectedPayment(found);
      },
    });
  };

  const handlePlaceOrder = async () => {
    const order = await placeOrder();
    if (order) {
      navigation.navigate('OrderSuccessScreen', {
        orderId: order.id,
        orderNumber: order.orderNumber,
      });
    }
  };

  if (cartItems.length === 0) {
    return (
      <AppScreen edges={['top', 'left', 'right']}>
        <AppHeader
          showBack
          showCart={false}
          title="Checkout"
          onBackPress={() => navigation.goBack()}
        />
        <EmptyState
          actionTitle="Return to Bag"
          icon={<Truck color={colors.primary} size={36} />}
          subtitle="Your shopping bag has no items to checkout."
          title="Empty Checkout"
          onActionPress={() => navigation.navigate('CartScreen')}
        />
      </AppScreen>
    );
  }

  return (
    <AppScreen edges={['top', 'left', 'right', 'bottom']}>
      <AppHeader
        showBack
        showCart={false}
        title="Order Checkout"
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Error Banner */}
        {orderError && (
          <View style={styles.errorBanner}>
            <AppText color={colors.error} variant="bodySmall" weight="700">
              ⚠️ {orderError}
            </AppText>
          </View>
        )}

        {/* 1. Delivery Address Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.titleRow}>
              <MapPin color={colors.primary} size={18} />
              <AppText style={styles.sectionTitle} variant="subtitle" weight="700">
                1. DELIVERY ADDRESS
              </AppText>
            </View>
            <TouchableOpacity onPress={handleSelectAddressNav}>
              <AppText color={colors.accent} variant="caption" weight="700">
                {selectedAddress ? 'Change' : '+ Add Address'}
              </AppText>
            </TouchableOpacity>
          </View>

          {selectedAddress ? (
            <AddressCard
              address={selectedAddress}
              selected
              showActions={false}
            />
          ) : (
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.addAddressBox}
              onPress={handleSelectAddressNav}
            >
              <AppText color={colors.primary} variant="bodySmall" weight="700">
                + Select or Add Delivery Address
              </AppText>
            </TouchableOpacity>
          )}
        </View>

        {/* 2. Delivery Method Section */}
        <View style={styles.section}>
          <View style={styles.titleRow}>
            <Truck color={colors.primary} size={18} />
            <AppText style={styles.sectionTitle} variant="subtitle" weight="700">
              2. DELIVERY SPEED
            </AppText>
          </View>

          {deliveryOptions.map((opt: DeliveryOption) => (
            <DeliveryOptionCard
              key={opt.id}
              option={opt}
              selected={selectedDelivery.id === opt.id}
              onSelect={() => setSelectedDelivery(opt)}
            />
          ))}
        </View>

        {/* 3. Payment Method Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.titleRow}>
              <CreditCard color={colors.primary} size={18} />
              <AppText style={styles.sectionTitle} variant="subtitle" weight="700">
                3. PAYMENT METHOD
              </AppText>
            </View>
            <TouchableOpacity onPress={handleSelectPaymentNav}>
              <AppText color={colors.accent} variant="caption" weight="700">
                Change
              </AppText>
            </TouchableOpacity>
          </View>

          <PaymentMethodCard
            method={selectedPayment}
            selected
            onSelect={handleSelectPaymentNav}
          />
        </View>

        {/* 4. Order Items Section */}
        <View style={styles.section}>
          <AppText style={styles.sectionTitle} variant="subtitle" weight="700">
            4. ORDER ITEMS ({cartItems.length})
          </AppText>
          {cartItems.map((item) => (
            <CheckoutItem key={item.id} item={item} />
          ))}
        </View>

        {/* 5. Coupons & Promo Section */}
        <View style={styles.section}>
          <AppText style={styles.sectionTitle} variant="subtitle" weight="700">
            5. PROMO CODE & DISCOUNTS
          </AppText>

          <FreeDeliveryBanner
            amountNeeded={pricing.amountNeededForFreeDelivery}
            isFreeDelivery={pricing.isFreeDelivery}
            subtotal={pricing.subtotal}
          />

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
        </View>

        {/* 6. Checkout Price Summary */}
        <CheckoutSummary totals={{
          subtotal: pricing.baseSubtotal,
          totalDiscount: pricing.productDiscount,
          couponDiscount: pricing.couponDiscount,
          deliveryCharge: pricing.deliveryFee,
          deliveryOptionFee: pricing.deliveryFee,
          grandTotal: pricing.total,
          itemCount: cartItems.reduce((acc, i) => acc + i.quantity, 0),
        }} />
      </ScrollView>

      {/* Place Order Sticky Bottom Bar */}
      <View style={styles.bottomBar}>
        <View style={styles.bottomPriceCol}>
          <AppText color={colors.textMuted} variant="caption">
            Total Payable
          </AppText>
          <AppText color={colors.primary} variant="h3" weight="900">
            {formatCurrency(pricing.total)}
          </AppText>
        </View>

        <AppButton
          loading={placingOrder}
          size="lg"
          style={styles.placeOrderBtn}
          testID="place-order-btn"
          title={placingOrder ? 'PLACING ORDER...' : 'PLACE ORDER'}
          variant="primary"
          onPress={handlePlaceOrder}
        />
      </View>
    </AppScreen>
  );
};
