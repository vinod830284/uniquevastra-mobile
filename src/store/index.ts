import { configureStore } from '@reduxjs/toolkit';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import authReducer from '@/features/auth/store/authSlice';
import mobileProductReducer from '@/features/products/store/mobileProductSlice';
import cartReducer from '@/features/cart/store/cartSlice';
import addressReducer from '@/features/addresses/store/addressSlice';
import checkoutReducer from '@/features/checkout/store/checkoutSlice';
import orderReducer from '@/features/orders/store/orderSlice';
import paymentReducer from '@/features/payment/store/paymentSlice';
import homeReducer from '@/features/home/store/homeSlice';

// Redux Toolkit Store Setup
export const store = configureStore({
  reducer: {
    auth: authReducer,
    home: homeReducer,
    mobileProduct: mobileProductReducer,
    cart: cartReducer,
    address: addressReducer,
    checkout: checkoutReducer,
    order: orderReducer,
    payment: paymentReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

// Re-export existing feature stores for seamless backward compatibility
export { useAuthStore } from './slices/authStore';
export { useCartStore } from '../features/cart/store/cartStore';
export { useWishlistStore } from '../features/wishlist/store/wishlistStore';
export { useOrderStore } from '../features/orders/store/orderStore';
