import React from 'react';
import { StyleSheet, View, useColorScheme } from 'react-native';
import { ToastConfigParams } from 'react-native-toast-message';
import { AlertTriangle, CheckCircle2, Info, XCircle } from 'lucide-react-native';
import { AppText } from '../AppText/AppText';
import { darkColors, lightColors, radius, shadows, spacing } from '@/theme';
import { styles } from './AppToast.styles';

const LuxuryToastCard: React.FC<{
  title?: string;
  subtitle?: string;
  type: 'success' | 'error' | 'info' | 'warning';
}> = ({ title, subtitle, type }) => {
  const isDark = useColorScheme() === 'dark';
  const theme = isDark ? darkColors : lightColors;

  const getThemeDetails = () => {
    switch (type) {
      case 'success':
        return {
          borderColor: theme.success || '#10B981',
          icon: <CheckCircle2 color={theme.success || '#10B981'} size={20} />,
        };
      case 'error':
        return {
          borderColor: theme.error || '#EF4444',
          icon: <XCircle color={theme.error || '#EF4444'} size={20} />,
        };
      case 'warning':
        return {
          borderColor: theme.warning || '#F59E0B',
          icon: <AlertTriangle color={theme.warning || '#F59E0B'} size={20} />,
        };
      case 'info':
      default:
        return {
          borderColor: theme.accent || '#C5A880',
          icon: <Info color={theme.accent || '#C5A880'} size={20} />,
        };
    }
  };

  const { borderColor, icon } = getThemeDetails();

  return (
    <View
      style={[
        styles.toastCard,
        {
          backgroundColor: isDark ? '#1E1E1E' : '#FFFFFF',
          borderLeftColor: borderColor,
          borderColor: isDark ? '#2D2D2D' : '#E5E7EB',
        },
      ]}
    >
      <View style={styles.iconContainer}>{icon}</View>

      <View style={styles.textContainer}>
        {title && (
          <AppText
            color={isDark ? '#F9FAFB' : '#111827'}
            style={styles.title}
            variant="bodySmall"
            weight="700"
          >
            {title}
          </AppText>
        )}
        {subtitle && (
          <AppText
            color={isDark ? '#9CA3AF' : '#6B7280'}
            style={styles.subtitle}
            variant="caption"
          >
            {subtitle}
          </AppText>
        )}
      </View>
    </View>
  );
};

export const toastConfig = {
  success: (props: ToastConfigParams<any>) => (
    <LuxuryToastCard subtitle={props.text2} title={props.text1} type="success" />
  ),
  error: (props: ToastConfigParams<any>) => (
    <LuxuryToastCard subtitle={props.text2} title={props.text1} type="error" />
  ),
  info: (props: ToastConfigParams<any>) => (
    <LuxuryToastCard subtitle={props.text2} title={props.text1} type="info" />
  ),
  warning: (props: ToastConfigParams<any>) => (
    <LuxuryToastCard subtitle={props.text2} title={props.text1} type="warning" />
  ),
};
