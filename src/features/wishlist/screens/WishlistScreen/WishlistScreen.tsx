import React from 'react';
import { FlatList, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { styles } from './WishlistScreen.styles';
import { EmptyWishlist } from '../../components/EmptyWishlist';
import { useWishlist } from '../../hooks/useWishlist';
import { MainStackParamList } from '@/app/navigation/types';
import { ProductCard } from '@/features/products/components/ProductCard';
import { AppHeader } from '@/shared/components/AppHeader/AppHeader';
import { AppScreen } from '@/shared/components/AppScreen/AppScreen';
import { AppText } from '@/shared/components/AppText/AppText';
import { Product } from '@/shared/types/models';
import { useCartStore } from '@/store';
import { colors, dimensions } from '@/theme';

type NavigationProp = NativeStackNavigationProp<MainStackParamList>;

export const WishlistScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { items, itemCount } = useWishlist();
  const cartCount = useCartStore((state) => state.getItemCount());

  const handleProductPress = (product: Product) => {
    navigation.navigate('ProductDetailsScreen', { product });
  };

  const handleExplore = () => {
    navigation.navigate('MainTabs', { screen: 'Categories' });
  };

  if (itemCount === 0) {
    return (
      <AppScreen edges={['top', 'left', 'right']}>
        <AppHeader
          cartCount={cartCount}
          showCart
          showWishlist
          wishlistCount={itemCount}
          onCartPress={() => navigation.navigate('CartScreen')}
        />
        <EmptyWishlist onExplore={handleExplore} />
      </AppScreen>
    );
  }

  return (
    <AppScreen edges={['top', 'left', 'right']}>
      <AppHeader
        cartCount={cartCount}
        showCart
        showWishlist
        wishlistCount={itemCount}
        onCartPress={() => navigation.navigate('CartScreen')}
      />

      <View style={styles.topHeader}>
        <AppText variant="h2" weight="800">
          Wishlist
        </AppText>
        <AppText color={colors.textSecondary} style={styles.subtitle} variant="caption">
          {itemCount} Saved Apparel Pieces
        </AppText>
      </View>

      <FlatList
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        data={items}
        keyExtractor={(item) => item.id}
        numColumns={2}
        renderItem={({ item }) => (
          <ProductCard
            cardWidth={dimensions.cardWidthGrid}
            product={item}
            onPress={handleProductPress}
          />
        )}
      />
    </AppScreen>
  );
};
