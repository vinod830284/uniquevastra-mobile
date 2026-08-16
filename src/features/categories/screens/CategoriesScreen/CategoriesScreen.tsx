import React, { useEffect, useState } from 'react';
import {
  FlatList,
  ImageBackground,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ChevronRight } from 'lucide-react-native';
import { styles } from './CategoriesScreen.styles';
import { ScreenNames } from '@/app/navigation/screenNames';
import { MainStackParamList } from '@/app/navigation/types';
import { categoryRepository } from '@/features/categories/services/categoryRepository';
import { AppHeader } from '@/shared/components/AppHeader/AppHeader';
import { AppScreen } from '@/shared/components/AppScreen/AppScreen';
import { AppText } from '@/shared/components/AppText/AppText';
import { Category } from '@/shared/types/models';
import { useCartStore, useWishlistStore } from '@/store';
import { colors } from '@/theme';

type NavigationProp = NativeStackNavigationProp<MainStackParamList>;

const ALL_CATEGORY: Category = {
  id: 'cat_all',
  name: 'All Collections',
  slug: 'all',
  image:
    'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&auto=format&fit=crop&q=80',
  itemCount: 30,
  featured: true,
};

export const CategoriesScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const [categories, setCategories] = useState<Category[]>([ALL_CATEGORY]);
  const cartCount = useCartStore((state) => state.getItemCount());

  const wishlistCount = useWishlistStore((state) => state.getItemCount());

  useEffect(() => {
    categoryRepository.getCategories().then((cats) => {
      setCategories([ALL_CATEGORY, ...cats]);
    });
  }, []);

  const handleCategorySelect = (category: Category) => {
    navigation.navigate('ProductListScreen', {
      categoryId: category.id,
      categoryName: category.name,
    });
  };

  return (
    <AppScreen edges={['top', 'left', 'right']}>
      <AppHeader
        cartCount={cartCount}
        showCart
        showWishlist
        wishlistCount={wishlistCount}
        onCartPress={() => navigation.navigate(ScreenNames.CART)}
        onWishlistPress={() => navigation.navigate(ScreenNames.WISHLIST)}
      />

      <View style={styles.headerContainer}>
        <AppText variant="h2" weight="800">
          Shop Categories
        </AppText>
        <AppText color={colors.textSecondary} style={styles.subtitle} variant="bodySmall">
          Discover apparel engineered for modern street culture.
        </AppText>
      </View>

      <FlatList
        contentContainerStyle={styles.listContent}
        data={categories}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            activeOpacity={0.9}
            accessibilityLabel={`Open ${item.name} category`}
            accessibilityRole="button"
            style={styles.card}
            onPress={() => handleCategorySelect(item)}
          >
            <ImageBackground
              imageStyle={styles.cardImage}
              source={{ uri: item.image }}
              style={styles.cardBg}
            >
              <View style={styles.cardOverlay}>
                <View style={styles.cardTextContent}>
                  <AppText color={colors.surface} variant="h3" weight="700">
                    {item.name}
                  </AppText>
                  <AppText color={colors.gray300} style={styles.itemCount} variant="caption">
                    {item.itemCount} Apparel Items
                  </AppText>
                </View>
                <View style={styles.arrowCircle}>
                  <ChevronRight color={colors.primary} size={18} />
                </View>
              </View>
            </ImageBackground>
          </TouchableOpacity>
        )}
      />
    </AppScreen>
  );
};
