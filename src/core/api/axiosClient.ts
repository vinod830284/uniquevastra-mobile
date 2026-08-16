import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { API_CONFIG } from './apiConfig';
import { ApiError } from './apiError';
import { secureStorage } from '../storage/secureStorage';

interface QueueItem {
  resolve: (value?: any) => void;
  reject: (reason?: any) => void;
}

let isRefreshing = false;
let failedQueue: QueueItem[] = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

export const axiosInstance = axios.create({
  baseURL: API_CONFIG.baseURL,
  timeout: API_CONFIG.timeout,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// REQUEST INTERCEPTOR: Automatically attach secure JWT access token
axiosInstance.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const token = await secureStorage.getAccessToken();
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// RESPONSE INTERCEPTOR: Handle data unwrapping, 401 token refresh queue, and error normalization
axiosInstance.interceptors.response.use(
  (response) => {
    const data = response.data;
    // Automatically unwrap NestJS TransformInterceptor response envelope if present
    if (data && typeof data === 'object' && 'data' in data && data.success !== undefined) {
      if (data.meta) {
        return { items: data.data, data: data.data, meta: data.meta };
      }
      return data.data;
    }
    return data;
  },
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

    if (!error.response) {
      return Promise.reject(new ApiError(500, 'Network error. Please check internet connection.'));
    }

    const status = error.response.status;
    const responseData = error.response.data as any;

    // Handle 401 Unauthorized with Refresh Token Queue
    if (status === 401 && originalRequest && !originalRequest._retry) {
      const path = originalRequest.url || '';
      const isAuthEndpoint = path.includes('/auth/login') || path.includes('/auth/register') || path.includes('/auth/refresh');

      if (!isAuthEndpoint) {
        if (isRefreshing) {
          return new Promise((resolve, reject) => {
            failedQueue.push({ resolve, reject });
          })
            .then((token) => {
              if (originalRequest.headers) {
                originalRequest.headers.Authorization = `Bearer ${token}`;
              }
              return axiosInstance(originalRequest);
            })
            .catch((err) => Promise.reject(err));
        }

        originalRequest._retry = true;
        isRefreshing = true;

        try {
          const refreshToken = await secureStorage.getRefreshToken();
          if (!refreshToken) {
            throw new Error('No refresh token available');
          }

          const refreshResponse = await axios.post(`${API_CONFIG.baseURL}/auth/refresh`, {
            refreshToken,
          });

          const refreshPayload = refreshResponse.data?.data || refreshResponse.data;
          const newAccessToken = refreshPayload?.accessToken || refreshPayload?.tokens?.accessToken;
          const newRefreshToken = refreshPayload?.refreshToken || refreshPayload?.tokens?.refreshToken;

          if (!newAccessToken) {
            throw new Error('Failed to refresh authentication session');
          }

          await secureStorage.setTokens(newAccessToken, newRefreshToken || refreshToken);

          axiosInstance.defaults.headers.common.Authorization = `Bearer ${newAccessToken}`;
          if (originalRequest.headers) {
            originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
          }

          processQueue(null, newAccessToken);
          isRefreshing = false;

          return axiosInstance(originalRequest);
        } catch (refreshErr) {
          processQueue(refreshErr, null);
          isRefreshing = false;
          await secureStorage.clearTokens();
          return Promise.reject(ApiError.fromResponse(401, responseData));
        }
      }
    }

    return Promise.reject(ApiError.fromResponse(status, responseData));
  }
);

export class AxiosHttpClient {
  async get<T = any>(path: string, params?: Record<string, any>): Promise<T> {
    const res = await axiosInstance.get(path, { params });
    return res as unknown as T;
  }

  async post<T = any>(path: string, data?: any, options?: any): Promise<T> {
    const res = await axiosInstance.post(path, data, options);
    return res as unknown as T;
  }

  async patch<T = any>(path: string, data?: any, options?: any): Promise<T> {
    const res = await axiosInstance.patch(path, data, options);
    return res as unknown as T;
  }

  async put<T = any>(path: string, data?: any, options?: any): Promise<T> {
    const res = await axiosInstance.put(path, data, options);
    return res as unknown as T;
  }

  async delete<T = any>(path: string, options?: any): Promise<T> {
    const res = await axiosInstance.delete(path, options);
    return res as unknown as T;
  }
}

export const axiosHttpClient = new AxiosHttpClient();
