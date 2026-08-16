import React, { useCallback, useEffect, useMemo } from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AlertCircle, Heart } from 'lucide-react-native';
import { styles } from './ProductDetailsScreen.styles';
import { AddToCartBar } from '../../components/AddToCartBar';
import { ColorSelector } from '../../components/ColorSelector';
import { DeliveryChecker } from '../../components/DeliveryChecker';
import { ProductDescription } from '../../components/ProductDescription';
import { ProductDetailsSkeleton } from '../../components/ProductDetailsSkeleton';
import { ProductFeatures } from '../../components/ProductFeatures';
import { ProductImageGallery } from '../../components/ProductImageGallery';
import { ProductInfo } from '../../components/ProductInfo';
import { ProductPrice } from '../../components/ProductPrice';
import { QuantitySelector } from '../../components/QuantitySelector';
import { RelatedProducts } from '../../components/RelatedProducts';
import { ReviewPreview } from '../../components/ReviewPreview';
import { SizeSelector } from '../../components/SizeSelector';
import { useProductDetails } from '../../hooks/useProductDetails';
import { useProductSelection } from '../../hooks/useProductSelection';
import { useProducts } from '../../hooks/useProducts';
import { MainStackParamList } from '@/app/navigation/types';
import { useRecentlyViewed } from '@/features/discovery/hooks/useRecentlyViewed';
import { useReviews } from '@/features/reviews/hooks/useReviews';
import { AppHeader } from '@/shared/components/AppHeader/AppHeader';
import { AppIconButton } from '@/shared/components/AppIconButton/AppIconButton';
import { AppScreen } from '@/shared/components/AppScreen/AppScreen';
import { AppText } from '@/shared/components/AppText/AppText';
import { EmptyState } from '@/shared/components/EmptyState/EmptyState';
import { Product } from '@/shared/types/models';
import { showToast } from '@/shared/utils/toast';
import { useCartStore, useWishlistStore } from '@/store';
import { colors } from '@/theme';

type RouteProps = RouteProp<MainStackParamList, 'ProductDetailsScreen'>;
type NavigationProp = NativeStackNavigationProp<MainStackParamList>;

export const ProductDetailsScreen: React.FC = () => {
  const route = useRoute<RouteProps>();
  const navigation = useNavigation<NavigationProp>();
  const { addRecentlyViewed } = useRecentlyViewed();

  // Resolve productId from route parameters
  const productId = useMemo(() => {
    if (route.params) {
      if ('productId' in route.params && route.params.productId) {
        return route.params.productId;
      }
      if ('product' in route.params && route.params.product?.id) {
        return route.params.product.id;
      }
    }
    return undefined;
  }, [route.params]);

  const { product, loading, error, retry } = useProductDetails(productId);
  const { ratingDistribution, reviews: liveReviews } = useReviews(productId || '');

  // Track recently viewed product
  useEffect(() => {
    if (productId) {
      addRecentlyViewed(productId);
    }
  }, [productId, addRecentlyViewed]);

  const {
    selectedSize,
    selectedColor,
    quantity,
    validationError,
    selectSize,
    selectColor,
    increaseQuantity,
    decreaseQuantity,
    validateAndGetCartItem,
  } = useProductSelection(product);

  const { products: relatedList } = useProducts({ pageSize: 6 });
  const addItem = useCartStore((state) => state.addItem);
  const cartCount = useCartStore((state) => state.getItemCount());
  const { isWishlisted, toggleWishlist } = useWishlistStore();

  const wishlisted = product ? isWishlisted(product.id) : false;

  const handleAddToCart = async () => {
    const cartItem = validateAndGetCartItem();
    if (!cartItem) return;

    try {
      await addItem(
        cartItem.product,
        cartItem.selectedSize,
        cartItem.selectedColor,
        cartItem.quantity
      );

      showToast.success('Added to Shopping Bag 🎉', {
        description: `${cartItem.product.name} (${cartItem.selectedSize} / ${cartItem.selectedColor.name})`,
        action: {
          label: 'View Bag',
          onClick: () => navigation.navigate('CartScreen'),
        },
      });
    } catch (err: any) {
      showToast.error('Could not add item to bag', {
        description: err?.message || 'Please select size/color and try again.',
      });
    }
  };

  const handleRelatedProductPress = useCallback(
    (relatedProduct: Product) => {
      navigation.push('ProductDetailsScreen', { product: relatedProduct });
    },
    [navigation]
  );

  const handleOpenReviews = useCallback(() => {
    navigation.navigate('ReviewsScreen', { productId: productId || '' });
  }, [navigation, productId]);

  if (loading) {
    return (
      <AppScreen edges={['top', 'left', 'right']}>
        <AppHeader showBack onBackPress={() => navigation.goBack()} />
        <ProductDetailsSkeleton />
      </AppScreen>
    );
  }

  if (error || !product) {
    return (
      <AppScreen edges={['top', 'left', 'right']}>
        <AppHeader showBack onBackPress={() => navigation.goBack()} />
        <EmptyState
          actionTitle="Try Again"
          icon={<AlertCircle color={colors.error} size={32} />}
          subtitle={error || 'Product details not found.'}
          title="Unable to Load Product"
          onActionPress={retry}
        />
      </AppScreen>
    );
  }

  const currentPrice = (product.discountPrice || product.price) * quantity;
  const currentRating = ratingDistribution.total > 0 ? ratingDistribution.average : product.rating;
  const currentReviewCount = ratingDistribution.total > 0 ? ratingDistribution.total : product.reviewCount;

  return (
    <AppScreen edges={['top', 'left', 'right']}>
      {/* Header */}
      <AppHeader
        showBack
        cartCount={cartCount}
        showCart
        onBackPress={() => navigation.goBack()}
        onCartPress={() => navigation.navigate('CartScreen')}
        rightActions={
          <View style={styles.headerRight}>
            <AppIconButton
              icon={
                <Heart
                  color={wishlisted ? colors.error : colors.textPrimary}
                  fill={wishlisted ? colors.error : 'transparent'}
                  size={20}
                />
              }
              style={styles.headerActionMargin}
              onPress={() => toggleWishlist(product)}
            />
            <AppIconButton
              badgeCount={cartCount}
              icon={<Heart color="transparent" size={0} />}
              onPress={() => navigation.navigate('CartScreen')}
            />
          </View>
        }
      />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* 1. Image Gallery */}
        <ProductImageGallery images={product.images} />

        {/* Details Wrapper */}
        <View style={styles.detailsContent}>
          {/* 2. Product Info */}
          <ProductInfo
            fit={product.fit}
            name={product.name}
            tagline={product.tagline}
          />

          {/* 3. Rating & Reviews Preview */}
          <TouchableOpacity activeOpacity={0.8} onPress={handleOpenReviews}>
            <ReviewPreview
              rating={currentRating}
              reviewCount={currentReviewCount}
              onViewAllPress={handleOpenReviews}
            />
          </TouchableOpacity>

          {/* 4. Price Section */}
          <ProductPrice
            discountPrice={product.discountPrice}
            price={product.price}
          />

          {/* Validation Error Banner */}
          {validationError && (
            <View style={styles.validationBanner}>
              <AppText color={colors.error} variant="bodySmall" weight="700">
                ⚠️ {validationError}
              </AppText>
            </View>
          )}

          {/* 5. Color Selection */}
          <ColorSelector
            colorsList={product.availableColors || product.colors}
            selectedColor={selectedColor}
            onSelectColor={selectColor}
          />

          {/* 6. Size Selection */}
          <SizeSelector
            availableSizes={product.availableSizes || product.sizes}
            error={validationError}
            selectedSize={selectedSize}
            sizeChart={product.sizeChart}
            sizes={product.sizes}
            onSelectSize={selectSize}
          />

          {/* 7. Quantity Selector */}
          <QuantitySelector
            maxStock={product.stockCount}
            quantity={quantity}
            onDecrease={decreaseQuantity}
            onIncrease={increaseQuantity}
          />

          {/* 8. Delivery Checker */}
          <DeliveryChecker />

          {/* 9. Description & Care Instructions */}
          <ProductDescription
            careInstructions={product.careInstructions}
            description={product.description}
            fabricDetails={product.fabricDetails}
            fit={product.fit}
          />

          {/* 10. Product Feature Highlights */}
          <ProductFeatures features={product.features} />

          {/* 11. Related Products Carousel */}
          <RelatedProducts
            products={relatedList.filter((p) => p.id !== product.id)}
            onProductPress={handleRelatedProductPress}
          />
        </View>
      </ScrollView>

      {/* Sticky Bottom Add to Cart Bar */}
      <AddToCartBar
        totalPrice={currentPrice}
        onAddToCart={handleAddToCart}
        onBuyNow={handleAddToCart}
      />
    </AppScreen>
  );
};
