import React from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { ProductCard } from '@/shared/components/ProductCard/ProductCard';
import { Product } from '@/shared/types/models';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, spacing } from '@/theme';
import { styles } from './NewArrivalsSection.styles';

export interface NewArrivalsSectionProps {
  products: Product[];
  onProductPress: (product: Product) => void;
  onViewAllPress: () => void;
}

export const NewArrivalsSection: React.FC<NewArrivalsSectionProps> = React.memo(
  ({ products, onProductPress, onViewAllPress }) => {
    if (!products || products.length === 0) return null;

    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <AppText style={styles.title} variant="subtitle" weight="700">
            NEW ARRIVALS
          </AppText>
          <TouchableOpacity activeOpacity={0.8} style={styles.viewAllRow} onPress={onViewAllPress}>
            <AppText color={colors.accent} variant="caption" weight="700">
              View All
            </AppText>
            <ChevronRight color={colors.accent} size={14} />
          </TouchableOpacity>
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

NewArrivalsSection.displayName = 'NewArrivalsSection';
