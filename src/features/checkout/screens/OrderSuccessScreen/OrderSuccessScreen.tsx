import React from 'react';
import { View } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CheckCircle, Package } from 'lucide-react-native';
import { styles } from './OrderSuccessScreen.styles';
import { MainStackParamList } from '@/app/navigation/types';
import { AppButton } from '@/shared/components/AppButton/AppButton';
import { AppScreen } from '@/shared/components/AppScreen/AppScreen';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors } from '@/theme';

type RouteProps = RouteProp<MainStackParamList, 'OrderSuccessScreen'>;
type NavigationProp = NativeStackNavigationProp<MainStackParamList>;

export const OrderSuccessScreen: React.FC = () => {
  const route = useRoute<RouteProps>();
  const navigation = useNavigation<NavigationProp>();

  const orderId = route.params?.orderId || 'ord_123';
  const orderNumber = route.params?.orderNumber || 'UV20260815001';

  const handleViewOrder = () => {
    navigation.navigate('OrderDetailsScreen', { orderId });
  };

  const handleContinueShopping = () => {
    navigation.navigate('MainTabs', { screen: 'Home' });
  };

  return (
    <AppScreen edges={['top', 'left', 'right', 'bottom']}>
      <View style={styles.container}>
        <View style={styles.card}>
          <View style={styles.iconCircle}>
            <CheckCircle color={colors.surface} size={48} />
          </View>

          <AppText style={styles.title} variant="h1" weight="900">
            Order Confirmed!
          </AppText>

          <AppText color={colors.textSecondary} style={styles.subtitle} variant="body">
            Thank you for shopping with UniqueVastra. Your order has been placed successfully.
          </AppText>

          {/* Order Details Badge */}
          <View style={styles.orderBadge}>
            <Package color={colors.accent} size={18} />
            <AppText color={colors.primary} style={styles.orderNumberText} variant="subtitle" weight="800">
              Order #{orderNumber}
            </AppText>
          </View>

          <AppText color={colors.textMuted} style={styles.estDate} variant="caption">
            Estimated Delivery: 3–5 Business Days
          </AppText>

          <View style={styles.buttonCol}>
            <AppButton
              size="lg"
              style={styles.btnMargin}
              title="VIEW ORDER DETAILS"
              variant="primary"
              onPress={handleViewOrder}
            />

            <AppButton
              size="lg"
              title="CONTINUE SHOPPING"
              variant="outline"
              onPress={handleContinueShopping}
            />
          </View>
        </View>
      </View>
    </AppScreen>
  );
};
