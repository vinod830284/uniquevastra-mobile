import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS, StorageKey } from './storageKeys';

export class StorageService {
  async getItem<T>(key: StorageKey | string): Promise<T | null> {
    try {
      const jsonValue = await AsyncStorage.getItem(key);
      return jsonValue != null ? (JSON.parse(jsonValue) as T) : null;
    } catch (e) {
      console.error(`[StorageService] Failed to get item for key "${key}"`, e);
      return null;
    }
  }

  async setItem<T>(key: StorageKey | string, value: T): Promise<boolean> {
    try {
      const jsonValue = JSON.stringify(value);
      await AsyncStorage.setItem(key, jsonValue);
      return true;
    } catch (e) {
      console.error(`[StorageService] Failed to set item for key "${key}"`, e);
      return false;
    }
  }

  async removeItem(key: StorageKey | string): Promise<boolean> {
    try {
      await AsyncStorage.removeItem(key);
      return true;
    } catch (e) {
      console.error(`[StorageService] Failed to remove item for key "${key}"`, e);
      return false;
    }
  }

  async clear(): Promise<boolean> {
    try {
      await AsyncStorage.clear();
      return true;
    } catch (e) {
      console.error('[StorageService] Failed to clear storage', e);
      return false;
    }
  }
}

export const storageService = new StorageService();
export { STORAGE_KEYS };
