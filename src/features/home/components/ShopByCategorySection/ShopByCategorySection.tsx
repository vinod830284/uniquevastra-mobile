import React from 'react';
import { Image, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Category } from '@/shared/types/models';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, shadows, spacing } from '@/theme';
import { styles } from './ShopByCategorySection.styles';

export interface ShopByCategorySectionProps {
  categories: Category[];
  onCategoryPress: (category: Category) => void;
}

export const ShopByCategorySection: React.FC<ShopByCategorySectionProps> = React.memo(
  ({ categories, onCategoryPress }) => {
    if (!categories || categories.length === 0) return null;

    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <AppText style={styles.title} variant="subtitle" weight="700">
            SHOP BY CATEGORY
          </AppText>
        </View>

        <ScrollView
          horizontal
          contentContainerStyle={styles.listContent}
          showsHorizontalScrollIndicator={false}
        >
          {categories.map((item) => (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.85}
              style={styles.card}
              onPress={() => onCategoryPress(item)}
            >
              <Image
                resizeMode="cover"
                source={{ uri: item.image }}
                style={styles.image}
              />
              <View style={styles.cardOverlay}>
                <AppText color={colors.surface} style={styles.categoryName} variant="bodySmall" weight="800">
                  {item.name}
                </AppText>
                <AppText color="rgba(255,255,255,0.75)" variant="caption">
                  {item.itemCount} Items
                </AppText>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    );
  }
);

ShopByCategorySection.displayName = 'ShopByCategorySection';
