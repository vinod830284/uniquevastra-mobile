import React from 'react';
import { StyleSheet, View } from 'react-native';
import { OrderStatus } from '../../types';
import { getOrderStatusColor } from '../../utils/orderUtils';
import { AppText } from '@/shared/components/AppText/AppText';
import { radius, spacing } from '@/theme';
import { styles } from './OrderStatusBadge.styles';

export interface OrderStatusBadgeProps {
  status: OrderStatus;
}

export const OrderStatusBadge: React.FC<OrderStatusBadgeProps> = React.memo(
  ({ status }) => {
    const { bg, text } = getOrderStatusColor(status);

    return (
      <View style={[styles.badge, { backgroundColor: bg }]}>
        <AppText color={text} style={styles.text} variant="caption" weight="800">
          {status.toUpperCase()}
        </AppText>
      </View>
    );
  }
);

OrderStatusBadge.displayName = 'OrderStatusBadge';
