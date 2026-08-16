import React, { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { ImageOff } from 'lucide-react-native';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius } from '@/theme';
import { styles } from './CartItemImage.styles';

export interface CartItemImageProps {
  uri?: string;
  size?: number;
}

export const CartItemImage: React.FC<CartItemImageProps> = React.memo(
  ({ uri, size = 90 }) => {
    const [imageError, setImageError] = useState<boolean>(false);

    if (!imageError && uri) {
      return (
        <View style={[styles.container, { width: size, height: size * 1.25 }]}>
          <Image
            resizeMode="cover"
            source={{ uri }}
            style={styles.image}
            onError={() => setImageError(true)}
          />
        </View>
      );
    }

    return (
      <View style={[styles.placeholder, { width: size, height: size * 1.25 }]}>
        <ImageOff color={colors.gray400} size={20} />
        <AppText color={colors.textMuted} style={styles.placeholderText} variant="caption">
          UV
        </AppText>
      </View>
    );
  }
);

CartItemImage.displayName = 'CartItemImage';
