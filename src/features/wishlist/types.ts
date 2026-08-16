import { Product } from '@/shared/types/models';

export interface WishlistState {
  items: Product[];
  hydrated: boolean;

  // Actions
  hydrate: () => Promise<void>;
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  toggleWishlist: (product: Product) => void;
  isWishlisted: (productId: string) => boolean;
  clearWishlist: () => void;
  getItemCount: () => number;
}
