import React from 'react';
import { ScrollView, View } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Package, ShieldCheck, Truck } from 'lucide-react-native';
import { styles } from './TrackOrderScreen.styles';
import { OrderStatusTimeline } from '../../components/OrderStatusTimeline';
import { useOrderDetails } from '../../hooks/useOrderDetails';
import { MainStackParamList } from '@/app/navigation/types';
import { AppHeader } from '@/shared/components/AppHeader/AppHeader';
import { AppScreen } from '@/shared/components/AppScreen/AppScreen';
import { AppText } from '@/shared/components/AppText/AppText';
import { EmptyState } from '@/shared/components/EmptyState/EmptyState';
import { colors } from '@/theme';

type RouteProps = RouteProp<MainStackParamList, 'TrackOrderScreen'>;
type NavigationProp = NativeStackNavigationProp<MainStackParamList>;

export const TrackOrderScreen: React.FC = () => {
  const route = useRoute<RouteProps>();
  const navigation = useNavigation<NavigationProp>();

  const orderId = route.params?.orderId || '';
  const { order, timelineSteps, loading } = useOrderDetails(orderId);

  if (!order) {
    return (
      <AppScreen edges={['top', 'left', 'right']}>
        <AppHeader
          showBack
          showCart={false}
          title="Track Order"
          onBackPress={() => navigation.goBack()}
        />
        <EmptyState
          actionTitle="Back to Orders"
          icon={<Package color={colors.primary} size={36} />}
          subtitle="Unable to find tracking details for this order."
          title="Tracking Unavailable"
          onActionPress={() => navigation.goBack()}
        />
      </AppScreen>
    );
  }

  return (
    <AppScreen edges={['top', 'left', 'right']}>
      <AppHeader
        showBack
        showCart={false}
        title="Live Order Tracking"
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Info Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Truck color={colors.primary} size={24} />
            <View style={styles.cardHeaderText}>
              <AppText variant="h3" weight="800">
                Order #{order.orderNumber}
              </AppText>
              <AppText color={colors.textSecondary} variant="caption">
                Carrier: Priority Express Surface Logistics
              </AppText>
            </View>
          </View>

          <View style={styles.estDateBanner}>
            <AppText color={colors.primary} variant="bodySmall" weight="700">
              Estimated Delivery: {order.estimatedDeliveryDate}
            </AppText>
          </View>
        </View>

        {/* Timeline */}
        <View style={styles.section}>
          <AppText style={styles.sectionTitle} variant="subtitle" weight="700">
            SHIPMENT MILESTONES
          </AppText>
          <OrderStatusTimeline steps={timelineSteps} />
        </View>

        {/* Security / Help Note */}
        <View style={styles.helpBox}>
          <ShieldCheck color={colors.accent} size={20} />
          <AppText color={colors.textSecondary} style={styles.helpText} variant="caption">
            All UniqueVastra shipments are tamper-evident sealed and insured against transit loss.
          </AppText>
        </View>
      </ScrollView>
    </AppScreen>
  );
};
