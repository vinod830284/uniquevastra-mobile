import { httpClient } from '@/core/api/httpClient';
import { ENDPOINTS } from '@/core/api/endpoints';
import { secureStorage } from '@/core/storage/secureStorage';
import { User } from '@/shared/types/models';

export class ApiAuthRepository {
  private mapBackendUserToFrontend(backendUser: any): User {
    return {
      id: backendUser.id,
      name: backendUser.name,
      email: backendUser.email,
      phone: backendUser.phone || '',
      avatarUrl: `https://ui-avatars.com/api/?name=${encodeURIComponent(backendUser.name)}&background=0D8ABC&color=fff`,
      createdAt: backendUser.createdAt || new Date().toISOString(),
      addresses: (backendUser.addresses || []).map((addr: any) => ({
        id: addr.id,
        fullName: addr.name || backendUser.name,
        phoneNumber: addr.phone || '',
        phone: addr.phone || '',
        streetAddress: addr.addressLine1 || '',
        addressLine1: addr.addressLine1 || '',
        addressLine2: addr.addressLine2 || '',
        city: addr.city || '',
        state: addr.state || '',
        postalCode: addr.postalCode || '',
        country: addr.country || 'India',
        isDefault: addr.isDefault ?? false,
        type: 'Home',
      })),
    };
  }

  async login(email: string, password?: string): Promise<{ user: User; token: string; refreshToken?: string }> {
    const payload = {
      email,
      password: password || 'CustomerPass@123',
    };

    const response = await httpClient.post(ENDPOINTS.AUTH.LOGIN, payload);
    const token = response.tokens?.accessToken || response.accessToken;
    const refreshToken = response.tokens?.refreshToken || response.refreshToken;
    const user = this.mapBackendUserToFrontend(response.user || response.data?.user || response);

    if (token) {
      await secureStorage.setTokens(token, refreshToken);
    }

    return { user, token, refreshToken };
  }

  async register(name: string, email: string, password?: string, phone?: string): Promise<{ user: User; token: string; refreshToken?: string }> {
    const payload = {
      name,
      email,
      password: password || 'CustomerPass@123',
      phone: phone || '',
    };

    const response = await httpClient.post(ENDPOINTS.AUTH.REGISTER, payload);
    const token = response.tokens?.accessToken || response.accessToken;
    const refreshToken = response.tokens?.refreshToken || response.refreshToken;
    const user = this.mapBackendUserToFrontend(response.user || response.data?.user || response);

    if (token) {
      await secureStorage.setTokens(token, refreshToken);
    }

    return { user, token, refreshToken };
  }

  async getProfile(): Promise<User> {
    const response = await httpClient.get(ENDPOINTS.AUTH.ME);
    return this.mapBackendUserToFrontend(response);
  }

  async logout(): Promise<void> {
    try {
      const refreshToken = await secureStorage.getRefreshToken();
      await httpClient.post(ENDPOINTS.AUTH.LOGOUT, { refreshToken });
    } catch {
      // Ignore API failure on logout
    } finally {
      await secureStorage.clearTokens();
    }
  }
}

export const apiAuthRepository = new ApiAuthRepository();
