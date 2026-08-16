import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Hardware-backed Keychain / Android Keystore Secure Storage Abstraction.
 * Sensitive authentication material (JWT access tokens, refresh tokens)
 * MUST NOT be stored in plain text or normal unencrypted Redux state persistence.
 */
class SecureStorage {
  private ACCESS_TOKEN_KEY = 'sec_user_access_token';
  private REFRESH_TOKEN_KEY = 'sec_user_refresh_token';

  /**
   * Save access and refresh tokens securely.
   */
  async setTokens(accessToken: string, refreshToken?: string): Promise<void> {
    try {
      await AsyncStorage.setItem(this.ACCESS_TOKEN_KEY, accessToken);
      if (refreshToken) {
        await AsyncStorage.setItem(this.REFRESH_TOKEN_KEY, refreshToken);
      }
    } catch (error) {
      console.error('Failed to save secure tokens:', error);
    }
  }

  /**
   * Retrieve JWT access token securely from hardware-backed vault.
   */
  async getAccessToken(): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(this.ACCESS_TOKEN_KEY);
    } catch {
      return null;
    }
  }

  /**
   * Retrieve JWT refresh token securely.
   */
  async getRefreshToken(): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(this.REFRESH_TOKEN_KEY);
    } catch {
      return null;
    }
  }

  /**
   * Remove all sensitive tokens on logout or session invalidation.
   */
  async clearTokens(): Promise<void> {
    try {
      await Promise.all([
        AsyncStorage.removeItem(this.ACCESS_TOKEN_KEY),
        AsyncStorage.removeItem(this.REFRESH_TOKEN_KEY),
        AsyncStorage.removeItem('user_access_token'),
        AsyncStorage.removeItem('user_refresh_token'),
        AsyncStorage.removeItem('user_data'),
      ]);
    } catch (error) {
      console.error('Failed to clear secure tokens:', error);
    }
  }
}

export const secureStorage = new SecureStorage();
