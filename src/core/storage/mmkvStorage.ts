import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Fast Local Storage Abstraction for NON-SENSITIVE Client Data.
 * Suitable for:
 * - Theme preferences (light/dark mode)
 * - Language settings
 * - Recently applied filter defaults
 * - Non-sensitive cached UI preferences
 *
 * NOTE: Highly sensitive authentication secrets MUST use secureStorage instead.
 */
class MMKVStorage {
  async setItem(key: string, value: string): Promise<void> {
    try {
      await AsyncStorage.setItem(`mmkv_app_${key}`, value);
    } catch (e) {
      console.error(`Error saving MMKV preference ${key}:`, e);
    }
  }

  async getItem(key: string): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(`mmkv_app_${key}`);
    } catch {
      return null;
    }
  }

  async removeItem(key: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(`mmkv_app_${key}`);
    } catch (e) {
      console.error(`Error removing MMKV preference ${key}:`, e);
    }
  }
}

export const mmkvStorage = new MMKVStorage();
