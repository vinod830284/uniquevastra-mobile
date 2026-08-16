import { Platform } from 'react-native';

const getBaseUrl = (): string => {
  if (__DEV__) {
    if (Platform.OS === 'android') {
      return 'http://10.0.2.2:3000/api/v1';
    }
    return 'http://localhost:3000/api/v1';
  }
  return 'https://api.uniquevastra.com/api/v1';
};

export const API_CONFIG = {
  baseURL: getBaseUrl(),
  timeout: 15000,
};
