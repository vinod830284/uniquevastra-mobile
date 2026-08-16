import { createAsyncThunk } from '@reduxjs/toolkit';
import { bannerApi } from '../api/bannerApi';
import { Banner } from '../types';

export const fetchHomeBanners = createAsyncThunk<
  Banner[],
  void,
  { rejectValue: string }
>('home/fetchBanners', async (_, { rejectWithValue }) => {
  try {
    const banners = await bannerApi.getActiveBanners();
    return banners;
  } catch (err: any) {
    return rejectWithValue(err?.message || 'Failed to fetch home banners');
  }
});
