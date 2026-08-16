import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { ArrowLeft, Heart, Search, ShoppingBag, SlidersHorizontal } from 'lucide-react-native';
import { AppIconButton } from '../AppIconButton/AppIconButton';
import { AppText } from '../AppText/AppText';
import { colors, dimensions, spacing } from '@/theme';
import { styles } from './AppHeader.styles';

export interface AppHeaderProps {
  title?: string;
  showBack?: boolean;
  onBackPress?: () => void;
  showSearch?: boolean;
  onSearchPress?: () => void;
  showWishlist?: boolean;
  wishlistCount?: number;
  onWishlistPress?: () => void;
  showFilterSort?: boolean;
  activeFilterCount?: number;
  onFilterSortPress?: () => void;
  showCart?: boolean;
  cartCount?: number;
  onCartPress?: () => void;
  transparent?: boolean;
  rightActions?: React.ReactNode;
  style?: ViewStyle;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  title,
  showBack = false,
  onBackPress,
  showSearch = false,
  onSearchPress,
  showWishlist = false,
  wishlistCount = 0,
  onWishlistPress,
  showFilterSort = false,
  activeFilterCount = 0,
  onFilterSortPress,
  showCart = true,
  cartCount = 0,
  onCartPress,
  transparent = false,
  rightActions,
  style,
}) => {
  const iconColor = transparent ? colors.surface : colors.textPrimary;

  return (
    <View
      style={[
        styles.container,
        transparent ? styles.transparentBg : styles.solidBg,
        style,
      ]}
    >
      {/* Left Slot */}
      <View style={styles.leftSlot}>
        {showBack ? (
          <AppIconButton
            icon={<ArrowLeft color={iconColor} size={22} />}
            testID="header-back-btn"
            onPress={onBackPress}
          />
        ) : (
          <AppText
            color={transparent ? colors.surface : colors.primary}
            style={styles.brandTitle}
            variant="h2"
            weight="900"
          >
            UNIQUEVASTRA
          </AppText>
        )}
      </View>

      {/* Center Slot */}
      {showBack && title ? (
        <View style={styles.centerSlot}>
          <AppText
            numberOfLines={1}
            color={iconColor}
            variant="subtitle"
            weight="700"
          >
            {title}
          </AppText>
        </View>
      ) : null}

      {/* Right Slot */}
      <View style={styles.rightSlot}>
        {rightActions ? (
          rightActions
        ) : (
          <>
            {showSearch && (
              <AppIconButton
                icon={<Search color={iconColor} size={20} />}
                style={styles.actionGap}
                testID="header-search-btn"
                onPress={onSearchPress}
              />
            )}
            {showWishlist && (
              <AppIconButton
                badgeCount={wishlistCount}
                icon={<Heart color={iconColor} size={20} />}
                style={styles.actionGap}
                testID="header-wishlist-btn"
                onPress={onWishlistPress}
              />
            )}
            {showFilterSort && (
              <AppIconButton
                badgeCount={activeFilterCount}
                icon={<SlidersHorizontal color={iconColor} size={20} />}
                style={styles.actionGap}
                testID="header-filter-sort-btn"
                onPress={onFilterSortPress}
              />
            )}
            {showCart && (
              <AppIconButton
                badgeCount={cartCount}
                icon={<ShoppingBag color={iconColor} size={20} />}
                testID="header-cart-btn"
                onPress={onCartPress}
              />
            )}
          </>
        )}
      </View>
    </View>
  );
};
