import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Truck } from 'lucide-react-native';
import { DeliveryOption } from '@/features/checkout/types';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './DeliveryInfoCard.styles';

export interface DeliveryInfoCardProps {
  deliveryOption?: DeliveryOption | null;
}

export const DeliveryInfoCard: React.FC<DeliveryInfoCardProps> = React.memo(
  ({ deliveryOption }) => {
    const title = deliveryOption?.title || (deliveryOption as any)?.name || 'Standard Express Delivery';
    const estimatedDelivery =
      deliveryOption?.estimatedDelivery ||
      (deliveryOption as any)?.estimatedDays ||
      '3-5 Business Days';

    return (
      <View style={styles.card}>
        <View style={styles.header}>
          <Truck color={colors.primary} size={16} />
          <AppText style={styles.title} variant="bodySmall" weight="700">
            DELIVERY SPEED & METHOD
          </AppText>
        </View>

        <View style={styles.row}>
          <AppText variant="bodySmall" weight="700">
            {title}
          </AppText>
          <AppText color={colors.textSecondary} variant="caption">
            {estimatedDelivery}
          </AppText>
        </View>
      </View>
    );
  }
);

DeliveryInfoCard.displayName = 'DeliveryInfoCard';
