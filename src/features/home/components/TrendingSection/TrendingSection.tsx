import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Flame } from 'lucide-react-native';
import { ProductCard } from '@/shared/components/ProductCard/ProductCard';
import { Product } from '@/shared/types/models';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, spacing } from '@/theme';
import { styles } from './TrendingSection.styles';

export interface TrendingSectionProps {
  products: Product[];
  onProductPress: (product: Product) => void;
}

export const TrendingSection: React.FC<TrendingSectionProps> = React.memo(
  ({ products, onProductPress }) => {
    if (!products || products.length === 0) return null;

    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Flame color={colors.accent} size={18} />
          <AppText style={styles.title} variant="subtitle" weight="700">
            TRENDING NOW
          </AppText>
        </View>

        <ScrollView
          horizontal
          contentContainerStyle={styles.listContent}
          showsHorizontalScrollIndicator={false}
        >
          {products.map((item) => (
            <View key={item.id} style={styles.cardWrapper}>
              <ProductCard product={item} onPress={() => onProductPress(item)} />
            </View>
          ))}
        </ScrollView>
      </View>
    );
  }
);

TrendingSection.displayName = 'TrendingSection';
