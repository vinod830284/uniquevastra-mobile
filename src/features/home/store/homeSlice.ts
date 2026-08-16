import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { fetchHomeBanners } from './homeThunks';
import { Banner } from '../types';

export interface HomeState {
  banners: Banner[];
  loading: boolean;
  error: string | null;
}

const initialState: HomeState = {
  banners: [],
  loading: false,
  error: null,
};

export const homeSlice = createSlice({
  name: 'home',
  initialState,
  reducers: {
    setBanners: (state, action: PayloadAction<Banner[]>) => {
      state.banners = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchHomeBanners.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchHomeBanners.fulfilled, (state, action: PayloadAction<Banner[]>) => {
        state.loading = false;
        state.banners = action.payload;
      })
      .addCase(fetchHomeBanners.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to load home banners';
      });
  },
});

export const { setBanners } = homeSlice.actions;
export default homeSlice.reducer;
