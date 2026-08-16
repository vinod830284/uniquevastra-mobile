import Toast from 'react-native-toast-message';

export interface ToastOptions {
  description?: string;
  duration?: number;
  position?: 'top' | 'bottom';
  action?: {
    label: string;
    onClick: () => void;
  };
  onPress?: () => void;
  onHide?: () => void;
}

/**
 * Centralized Luxury Toast Utility for UniqueVastra Mobile Application.
 * Standardized wrapper around react-native-toast-message.
 */
export const showToast = {
  success: (message: string, options?: ToastOptions) => {
    Toast.show({
      type: 'success',
      text1: message,
      text2: options?.description,
      visibilityTime: options?.duration || 3000,
      position: options?.position || 'top',
      onPress: options?.onPress,
      onHide: options?.onHide,
    });
  },

  error: (message: string, options?: ToastOptions) => {
    Toast.show({
      type: 'error',
      text1: message,
      text2: options?.description,
      visibilityTime: options?.duration || 4000,
      position: options?.position || 'top',
      onPress: options?.onPress,
      onHide: options?.onHide,
    });
  },

  info: (message: string, options?: ToastOptions) => {
    Toast.show({
      type: 'info',
      text1: message,
      text2: options?.description,
      visibilityTime: options?.duration || 3000,
      position: options?.position || 'top',
      onPress: options?.onPress,
      onHide: options?.onHide,
    });
  },

  warning: (message: string, options?: ToastOptions) => {
    Toast.show({
      type: 'info',
      text1: message,
      text2: options?.description,
      visibilityTime: options?.duration || 3500,
      position: options?.position || 'top',
      onPress: options?.onPress,
      onHide: options?.onHide,
    });
  },

  hide: () => {
    Toast.hide();
  },
};
