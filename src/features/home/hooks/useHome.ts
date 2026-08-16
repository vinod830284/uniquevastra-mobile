import { useCallback, useEffect, useState } from 'react';
import { fetchHomeBanners } from '../store/homeThunks';
import { homeRepository } from '../services/homeRepository';
import { HomeContent } from '../types';
import { useAppDispatch, useAppSelector } from '@/store';

export const useHome = () => {
  const dispatch = useAppDispatch();
  const { banners, loading: bannersLoading } = useAppSelector((state) => state.home);

  const [homeContent, setHomeContent] = useState<HomeContent | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState<boolean>(false);

  const fetchHomeContent = useCallback(async () => {
    try {
      setError(null);
      // Dispatch Redux Toolkit createAsyncThunk for banners
      dispatch(fetchHomeBanners());
      const data = await homeRepository.getHomeContent();
      setHomeContent(data);
    } catch (err: any) {
      setError(err?.message || 'Failed to load home content.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [dispatch]);

  useEffect(() => {
    fetchHomeContent();
  }, [fetchHomeContent]);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    await fetchHomeContent();
  }, [fetchHomeContent]);

  // Combine Redux Store Banners state into homeContent
  const contentWithReduxBanners = homeContent
    ? {
        ...homeContent,
        heroBanners: banners.length > 0 ? banners : homeContent.heroBanners,
      }
    : null;

  return {
    homeContent: contentWithReduxBanners,
    loading: loading || (bannersLoading && !homeContent),
    error,
    refreshing,
    refresh,
  };
};
