import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './ProductPrice.styles';

export interface ProductPriceProps {
  price: number;
  discountPrice?: number;
}

export const ProductPrice: React.FC<ProductPriceProps> = React.memo(
  ({ price, discountPrice }) => {
    const discountPercent = discountPrice
      ? Math.round(((price - discountPrice) / price) * 100)
      : 0;

    return (
      <View style={styles.container}>
        <AppText color={colors.textPrimary} style={styles.currentPrice} variant="display" weight="900">
          ₹{discountPrice || price}
        </AppText>

        {discountPrice && (
          <>
            <AppText color={colors.textMuted} style={styles.originalPrice} variant="price">
              ₹{price}
            </AppText>
            <View style={styles.discountBadge}>
              <AppText color={colors.saleTagText} variant="caption" weight="800">
                {discountPercent}% OFF
              </AppText>
            </View>
          </>
        )}
      </View>
    );
  }
);

ProductPrice.displayName = 'ProductPrice';
