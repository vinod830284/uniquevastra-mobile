import React from 'react';
import { StyleSheet, View } from 'react-native';
import { CreditCard } from 'lucide-react-native';
import { PaymentMethod } from '@/features/checkout/types';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './PaymentInfoCard.styles';

export interface PaymentInfoCardProps {
  paymentMethod?: PaymentMethod | string | null;
  total?: number;
}

export const PaymentInfoCard: React.FC<PaymentInfoCardProps> = React.memo(
  ({ paymentMethod, total = 0 }) => {
    const title =
      typeof paymentMethod === 'string'
        ? paymentMethod
        : paymentMethod?.title || (paymentMethod as any)?.name || 'Online Payment / COD';

    return (
      <View style={styles.card}>
        <View style={styles.header}>
          <CreditCard color={colors.primary} size={16} />
          <AppText style={styles.title} variant="bodySmall" weight="700">
            PAYMENT INFORMATION
          </AppText>
        </View>

        <View style={styles.row}>
          <AppText color={colors.textSecondary} variant="bodySmall">
            Payment Option:
          </AppText>
          <AppText variant="bodySmall" weight="700">
            {title}
          </AppText>
        </View>

        <View style={styles.row}>
          <AppText color={colors.textSecondary} variant="bodySmall">
            Amount Paid:
          </AppText>
          <AppText color={colors.primary} variant="bodySmall" weight="800">
            ₹{total}
          </AppText>
        </View>
      </View>
    );
  }
);

PaymentInfoCard.displayName = 'PaymentInfoCard';
