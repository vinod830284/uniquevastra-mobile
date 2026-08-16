import React, { useState } from 'react';
import {
  ImageBackground,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { AppText } from '@/shared/components/AppText/AppText';
import { Category } from '@/shared/types/models';
import { colors, radius, shadows, spacing } from '@/theme';
import { styles } from './CategoryCard.styles';

export interface CategoryCardProps {
  category: Category;
  onPress: (category: Category) => void;
}

export const CategoryCard: React.FC<CategoryCardProps> = React.memo(
  ({ category, onPress }) => {
    const [imageError, setImageError] = useState<boolean>(false);

    return (
      <TouchableOpacity
        activeOpacity={0.88}
        accessibilityLabel={`Category ${category.name}`}
        accessibilityRole="button"
        style={styles.card}
        onPress={() => onPress(category)}
      >
        {!imageError ? (
          <ImageBackground
            imageStyle={styles.cardImage}
            source={{ uri: category.image }}
            style={styles.cardBg}
            onError={() => setImageError(true)}
          >
            <View style={styles.overlay}>
              <AppText
                align="center"
                color={colors.surface}
                numberOfLines={2}
                style={styles.categoryName}
                variant="bodySmall"
                weight="700"
              >
                {category.name}
              </AppText>
            </View>
          </ImageBackground>
        ) : (
          <View style={styles.fallbackBg}>
            <AppText
              align="center"
              color={colors.surface}
              numberOfLines={2}
              style={styles.categoryName}
              variant="bodySmall"
              weight="700"
            >
              {category.name}
            </AppText>
          </View>
        )}
      </TouchableOpacity>
    );
  }
);

CategoryCard.displayName = 'CategoryCard';
