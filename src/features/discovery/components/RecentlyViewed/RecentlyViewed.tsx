import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Clock } from 'lucide-react-native';
import { ProductCard } from '@/shared/components/ProductCard/ProductCard';
import { Product } from '@/shared/types/models';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, spacing } from '@/theme';
import { styles } from './RecentlyViewed.styles';

export interface RecentlyViewedProps {
  products: Product[];
  onProductPress: (product: Product) => void;
}

export const RecentlyViewed: React.FC<RecentlyViewedProps> = React.memo(
  ({ products, onProductPress }) => {
    if (products.length === 0) return null;

    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Clock color={colors.primary} size={18} />
          <AppText style={styles.title} variant="subtitle" weight="700">
            RECENTLY VIEWED
          </AppText>
        </View>

        <ScrollView
          horizontal
          contentContainerStyle={styles.listContent}
          showsHorizontalScrollIndicator={false}
        >
          {products.map((item) => (
            <View key={item.id} style={styles.cardWrapper}>
              <ProductCard
                product={item}
                onPress={() => onProductPress(item)}
              />
            </View>
          ))}
        </ScrollView>
      </View>
    );
  }
);

RecentlyViewed.displayName = 'RecentlyViewed';
