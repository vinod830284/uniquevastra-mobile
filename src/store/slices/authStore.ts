import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '@/shared/types/models';
import { apiAuthRepository } from '@/services/api/ApiAuthRepository';
import { secureStorage } from '@/core/storage/secureStorage';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isInitializing: boolean;
  isLoading: boolean;
  error: string | null;
  initAuth: () => Promise<void>;
  login: (email: string, password?: string) => Promise<{ success: boolean; error?: string }>;
  register: (name: string, email: string, password?: string, phone?: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  updateProfile: (data: Partial<User>) => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isInitializing: true,
  isLoading: false,
  error: null,

  initAuth: async () => {
    const startTime = Date.now();
    try {
      const token = (await secureStorage.getAccessToken()) || (await AsyncStorage.getItem('user_access_token'));
      const userData = await AsyncStorage.getItem('user_data');

      // Guarantee minimum 5 seconds display for Splash Screen
      const elapsedTime = Date.now() - startTime;
      const remainingTime = Math.max(0, 5000 - elapsedTime);
      if (remainingTime > 0) {
        await new Promise<void>((resolve) => setTimeout(() => resolve(), remainingTime));
      }

      if (token && userData) {
        set({
          token,
          user: JSON.parse(userData),
          isAuthenticated: true,
          isInitializing: false,
        });

        // Background refetch profile
        apiAuthRepository.getProfile().then((profile) => {
          set({ user: profile });
          AsyncStorage.setItem('user_data', JSON.stringify(profile));
        }).catch(() => {});
      } else {
        set({ token: null, user: null, isAuthenticated: false, isInitializing: false });
      }
    } catch {
      set({ token: null, user: null, isAuthenticated: false, isInitializing: false });
    }
  },

  login: async (email: string, password?: string): Promise<{ success: boolean; error?: string }> => {
    set({ isLoading: true, error: null });
    try {
      const { user, token } = await apiAuthRepository.login(email, password);
      if (user) {
        await AsyncStorage.setItem('user_data', JSON.stringify(user));
      }
      set({ user, token, isAuthenticated: true, isLoading: false, error: null });
      return { success: true };
    } catch (err: any) {
      const errMsg = err?.message || 'Login failed';
      set({ isLoading: false, error: errMsg });
      return { success: false, error: errMsg };
    }
  },

  register: async (name: string, email: string, password?: string, phone?: string): Promise<{ success: boolean; error?: string }> => {
    set({ isLoading: true, error: null });
    try {
      const { user, token } = await apiAuthRepository.register(name, email, password, phone);
      if (user) {
        await AsyncStorage.setItem('user_data', JSON.stringify(user));
      }
      set({ user, token, isAuthenticated: true, isLoading: false, error: null });
      return { success: true };
    } catch (err: any) {
      const errMsg = err?.message || 'Registration failed';
      set({ isLoading: false, error: errMsg });
      return { success: false, error: errMsg };
    }
  },

  logout: async () => {
    await apiAuthRepository.logout();
    set({ user: null, token: null, isAuthenticated: false });
  },

  updateProfile: (data: Partial<User>) => {
    set((state) => {
      const updatedUser = state.user ? { ...state.user, ...data } : null;
      if (updatedUser) {
        AsyncStorage.setItem('user_data', JSON.stringify(updatedUser));
      }
      return { user: updatedUser };
    });
  },
}));
