import { useCallback, useEffect, useState } from 'react';
import { fetchHomeBanners } from '../store/homeThunks';
import { MOCK_OFFER } from '../data/banners';
import { HOME_CATEGORIES } from '../data/categories';
import { HOME_PRODUCTS } from '../data/homeProducts';
import { HomeDataState } from '../types';
import { useAppDispatch, useAppSelector } from '@/store';

export const useHomeData = () => {
  const dispatch = useAppDispatch();
  const { banners: reduxBanners, loading: bannersLoading } = useAppSelector((state) => state.home);

  const [state, setState] = useState<HomeDataState>({
    banners: [],
    categories: [],
    newArrivals: [],
    featuredProducts: [],
    offer: MOCK_OFFER,
    loading: true,
    error: null,
  });

  const fetchData = useCallback(async () => {
    setState((prev: HomeDataState) => ({ ...prev, loading: true, error: null }));
    try {
      // Dispatch Redux Toolkit createAsyncThunk
      dispatch(fetchHomeBanners());

      const newArrivals = HOME_PRODUCTS.filter((p) => p.isNew);
      const featuredProducts = HOME_PRODUCTS.filter((p) => p.isBestseller || p.rating >= 4.8);

      setState({
        banners: [],
        categories: HOME_CATEGORIES,
        newArrivals,
        featuredProducts,
        offer: MOCK_OFFER,
        loading: false,
        error: null,
      });
    } catch (err) {
      setState((prev: HomeDataState) => ({
        ...prev,
        loading: false,
        error: 'Failed to fetch home data. Please try again.',
      }));
    }
  }, [dispatch]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const mappedBanners = reduxBanners.map((b) => ({
    id: b.id,
    tag: b.badge || 'NEW DROP',
    title: b.title,
    subtitle: b.subtitle || '',
    ctaText: b.buttonText || 'SHOP NOW',
    imageUrl: b.image,
  }));

  return {
    ...state,
    banners: mappedBanners,
    loading: state.loading || bannersLoading,
    refresh: fetchData,
  };
};
