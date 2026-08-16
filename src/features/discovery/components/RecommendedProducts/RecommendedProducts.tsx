import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Sparkles } from 'lucide-react-native';
import { ProductCard } from '@/shared/components/ProductCard/ProductCard';
import { Product } from '@/shared/types/models';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, spacing } from '@/theme';
import { styles } from './RecommendedProducts.styles';

export interface RecommendedProductsProps {
  products: Product[];
  onProductPress: (product: Product) => void;
  title?: string;
}

export const RecommendedProducts: React.FC<RecommendedProductsProps> = React.memo(
  ({ products, onProductPress, title = 'RECOMMENDED FOR YOU' }) => {
    if (products.length === 0) return null;

    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Sparkles color={colors.primary} size={18} />
          <AppText style={styles.title} variant="subtitle" weight="700">
            {title}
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

RecommendedProducts.displayName = 'RecommendedProducts';
