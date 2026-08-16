import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { CategoryCard } from '../CategoryCard';
import { SectionHeader } from '../SectionHeader';
import { Category } from '@/shared/types/models';
import { spacing } from '@/theme';
import { styles } from './CategorySection.styles';

export interface CategorySectionProps {
  categories: Category[];
  onCategoryPress: (category: Category) => void;
  onSeeAllPress?: () => void;
}

export const CategorySection: React.FC<CategorySectionProps> = React.memo(
  ({ categories, onCategoryPress, onSeeAllPress }) => {
    if (!categories || categories.length === 0) return null;

    return (
      <View style={styles.container}>
        <SectionHeader
          subtitle="Explore by style & silhouette"
          title="Shop by Category"
          onSeeAllPress={onSeeAllPress}
        />
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          data={categories}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <CategoryCard category={item} onPress={onCategoryPress} />
          )}
        />
      </View>
    );
  }
);

CategorySection.displayName = 'CategorySection';
