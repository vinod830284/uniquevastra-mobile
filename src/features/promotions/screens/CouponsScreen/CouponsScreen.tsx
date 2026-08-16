import React, { useCallback } from 'react';
import { FlatList, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { styles } from './CouponsScreen.styles';
import { CouponCard } from '../../components/CouponCard';
import { CouponInput } from '../../components/CouponInput';
import { useCoupons } from '../../hooks/useCoupons';
import { Coupon } from '../../types';
import { MainStackParamList } from '@/app/navigation/types';
import { calculateCartPricing } from '@/domain/pricing/pricingEngine';
import { AppHeader } from '@/shared/components/AppHeader/AppHeader';
import { AppScreen } from '@/shared/components/AppScreen/AppScreen';
import { AppText } from '@/shared/components/AppText/AppText';
import { useCartStore } from '@/store';

type NavigationProp = NativeStackNavigationProp<MainStackParamList>;

export const CouponsScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const cartItems = useCartStore((state) => state.items);

  // Derive current subtotal from pricing engine
  const pricing = calculateCartPricing(cartItems, null);

  const { coupons, appliedCoupon, applyCode, applyCoupon, removeCoupon } =
    useCoupons(cartItems, pricing.subtotal);

  const handleApplyCoupon = useCallback(
    (coupon: Coupon) => {
      const res = applyCoupon(coupon);
      if (res.isValid) {
        navigation.goBack();
      }
    },
    [applyCoupon, navigation]
  );

  return (
    <AppScreen edges={['top', 'left', 'right']}>
      <AppHeader
        showBack
        title="Available Coupons & Offers"
        onBackPress={() => navigation.goBack()}
      />

      <FlatList
        contentContainerStyle={styles.listContent}
        data={coupons}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <View style={styles.headerWrapper}>
            <AppText style={styles.title} variant="h3" weight="800">
              Apply Promo Code
            </AppText>

            <CouponInput
              onApplyCode={(code) => {
                const res = applyCode(code);
                if (res.isValid) {
                  setTimeout(() => navigation.goBack(), 300);
                }
                return res;
              }}
            />

            <AppText style={styles.sectionTitle} variant="subtitle" weight="700">
              EXCLUSIVE UNIQUEVASTRA COUPONS
            </AppText>
          </View>
        }
        renderItem={({ item }) => (
          <CouponCard
            coupon={item}
            isApplied={appliedCoupon?.id === item.id}
            onApply={handleApplyCoupon}
            onRemove={removeCoupon}
          />
        )}
      />
    </AppScreen>
  );
};
