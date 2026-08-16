import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Heart } from 'lucide-react-native';
import { AppButton } from '@/shared/components/AppButton/AppButton';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, spacing } from '@/theme';
import { styles } from './EmptyWishlist.styles';

export interface EmptyWishlistProps {
  onExplore: () => void;
}

export const EmptyWishlist: React.FC<EmptyWishlistProps> = React.memo(
  ({ onExplore }) => {
    return (
      <View style={styles.container}>
        <View style={styles.iconCircle}>
          <Heart color={colors.primary} size={42} />
        </View>

        <AppText style={styles.title} variant="h2" weight="800">
          Your Wishlist is Empty
        </AppText>

        <AppText color={colors.textSecondary} style={styles.subtitle} variant="body">
          Save your favorite luxury streetwear pieces here to review and purchase later.
        </AppText>

        <AppButton
          size="lg"
          style={styles.ctaBtn}
          title="EXPLORE COLLECTION"
          variant="primary"
          onPress={onExplore}
        />
      </View>
    );
  }
);

EmptyWishlist.displayName = 'EmptyWishlist';
