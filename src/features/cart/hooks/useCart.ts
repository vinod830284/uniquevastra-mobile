import { useMemo } from 'react';
import { useCartStore } from '../store/cartStore';

export const useCart = () => {
  const items = useCartStore((state) => state.items);
  const coupon = useCartStore((state) => state.coupon);
  const couponError = useCartStore((state) => state.couponError);
  const hydrated = useCartStore((state) => state.hydrated);

  const addItem = useCartStore((state) => state.addItem);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const increaseQuantity = useCartStore((state) => state.increaseQuantity);
  const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);
  const applyCoupon = useCartStore((state) => state.applyCoupon);
  const removeCoupon = useCartStore((state) => state.removeCoupon);
  const clearCart = useCartStore((state) => state.clearCart);

  const calculations = useMemo(() => {
    return useCartStore.getState().getTotals();
  }, [items, coupon]);

  return {
    items,
    coupon,
    couponError,
    hydrated,
    calculations,
    addItem,
    removeItem,
    updateQuantity,
    increaseQuantity,
    decreaseQuantity,
    applyCoupon,
    removeCoupon,
    clearCart,
  };
};
