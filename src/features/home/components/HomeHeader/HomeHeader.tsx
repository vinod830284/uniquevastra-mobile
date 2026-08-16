import React from 'react';
import { AppHeader } from '@/shared/components/AppHeader/AppHeader';
import { useCartStore, useWishlistStore } from '@/store';

export interface HomeHeaderProps {
  onWishlistPress: () => void;
  onCartPress: () => void;
}

export const HomeHeader: React.FC<HomeHeaderProps> = React.memo(
  ({ onWishlistPress, onCartPress }) => {
    const cartCount = useCartStore((state) => state.getItemCount());
    const wishlistCount = useWishlistStore((state) => state.getItemCount());

    return (
      <AppHeader
        cartCount={cartCount}
        showCart
        showWishlist
        wishlistCount={wishlistCount}
        onCartPress={onCartPress}
        onWishlistPress={onWishlistPress}
      />
    );
  }
);

HomeHeader.displayName = 'HomeHeader';
