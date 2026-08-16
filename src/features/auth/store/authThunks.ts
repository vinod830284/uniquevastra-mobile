import { createAsyncThunk } from '@reduxjs/toolkit';
import { apiAuthRepository } from '@/services/api/ApiAuthRepository';
import { secureStorage } from '@/core/storage/secureStorage';
import { setAuthLoading, setAuthSuccess, setAuthFailure, clearAuth } from './authSlice';

export const initAuthThunk = createAsyncThunk(
  'auth/initAuth',
  async (_, { dispatch }) => {
    dispatch(setAuthLoading(true));
    try {
      const accessToken = await secureStorage.getAccessToken();
      if (!accessToken) {
        dispatch(setAuthFailure('No active session'));
        return;
      }

      const userProfile = await apiAuthRepository.getProfile();
      if (userProfile) {
        dispatch(setAuthSuccess({ user: userProfile }));
      } else {
        await secureStorage.clearTokens();
        dispatch(clearAuth());
      }
    } catch {
      await secureStorage.clearTokens();
      dispatch(clearAuth());
    }
  }
);

export const loginThunk = createAsyncThunk<
  { success: boolean; error?: string },
  { email: string; password?: string }
>(
  'auth/login',
  async ({ email, password }, { dispatch }) => {
    dispatch(setAuthLoading(true));
    try {
      const { user, token, refreshToken } = await apiAuthRepository.login(email, password);
      await secureStorage.setTokens(token, refreshToken);
      dispatch(setAuthSuccess({ user }));
      return { success: true };
    } catch (err: any) {
      const errMsg = err?.message || 'Login failed. Please check credentials.';
      dispatch(setAuthFailure(errMsg));
      return { success: false, error: errMsg };
    }
  }
);

export const registerThunk = createAsyncThunk<
  { success: boolean; error?: string },
  { name: string; email: string; password?: string; phone?: string }
>(
  'auth/register',
  async ({ name, email, password, phone }, { dispatch }) => {
    dispatch(setAuthLoading(true));
    try {
      const { user, token, refreshToken } = await apiAuthRepository.register(name, email, password, phone);
      await secureStorage.setTokens(token, refreshToken);
      dispatch(setAuthSuccess({ user }));
      return { success: true };
    } catch (err: any) {
      const errMsg = err?.message || 'Registration failed.';
      dispatch(setAuthFailure(errMsg));
      return { success: false, error: errMsg };
    }
  }
);

export const logoutThunk = createAsyncThunk(
  'auth/logout',
  async (_, { dispatch }) => {
    try {
      await apiAuthRepository.logout();
    } catch {
      // Ignore logout API failure
    } finally {
      await secureStorage.clearTokens();
      dispatch(clearAuth());
    }
  }
);
