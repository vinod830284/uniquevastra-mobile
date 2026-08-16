import { useWishlistStore } from '../store/wishlistStore';

export const useWishlist = () => {
  const items = useWishlistStore((state) => state.items);
  const hydrated = useWishlistStore((state) => state.hydrated);

  const addItem = useWishlistStore((state) => state.addItem);
  const removeItem = useWishlistStore((state) => state.removeItem);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const isWishlisted = useWishlistStore((state) => state.isWishlisted);
  const clearWishlist = useWishlistStore((state) => state.clearWishlist);
  const itemCount = items.length;

  return {
    items,
    itemCount,
    hydrated,
    addItem,
    removeItem,
    toggleWishlist,
    isWishlisted,
    clearWishlist,
  };
};
