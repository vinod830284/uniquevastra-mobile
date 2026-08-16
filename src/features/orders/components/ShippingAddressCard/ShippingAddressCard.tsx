import React from 'react';
import { StyleSheet, View } from 'react-native';
import { MapPin } from 'lucide-react-native';
import { Address } from '@/features/checkout/types';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './ShippingAddressCard.styles';

export interface ShippingAddressCardProps {
  address?: Address | any | null;
}

export const ShippingAddressCard: React.FC<ShippingAddressCardProps> = React.memo(
  ({ address }) => {
    if (!address) {
      return (
        <View style={styles.card}>
          <View style={styles.header}>
            <MapPin color={colors.primary} size={16} />
            <AppText style={styles.title} variant="bodySmall" weight="700">
              SHIPPING ADDRESS
            </AppText>
          </View>
          <AppText color={colors.textSecondary} variant="bodySmall">
            Standard Delivery Address
          </AppText>
        </View>
      );
    }

    const fullName = address.fullName || address.name || 'Valued Customer';
    const line1 = address.addressLine1 || address.streetAddress || address.street || '';
    const line2 = address.addressLine2 || address.landmark || '';
    const city = address.city || '';
    const state = address.state || '';
    const postalCode = address.postalCode || address.zipCode || address.pincode || '';
    const phone = address.phoneNumber || address.phone || '';

    return (
      <View style={styles.card}>
        <View style={styles.header}>
          <MapPin color={colors.primary} size={16} />
          <AppText style={styles.title} variant="bodySmall" weight="700">
            SHIPPING ADDRESS
          </AppText>
        </View>

        <AppText style={styles.name} variant="bodySmall" weight="700">
          {fullName}
        </AppText>

        {line1.length > 0 && (
          <AppText color={colors.textSecondary} variant="bodySmall">
            {line1}
            {line2 ? `, ${line2}` : ''}
          </AppText>
        )}

        <AppText color={colors.textSecondary} variant="bodySmall">
          {city ? `${city}, ` : ''}{state}{postalCode ? ` - ${postalCode}` : ''}
        </AppText>

        {phone.length > 0 && (
          <AppText color={colors.textMuted} style={styles.phone} variant="caption">
            Phone: {phone}
          </AppText>
        )}
      </View>
    );
  }
);

ShippingAddressCard.displayName = 'ShippingAddressCard';
