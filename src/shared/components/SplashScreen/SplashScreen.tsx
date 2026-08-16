import React, { useEffect, useRef } from 'react';
import {
  ActivityIndicator,
  Animated,
  StatusBar,
  StyleSheet,
  View,
  useColorScheme,
} from 'react-native';
import { AppText } from '../AppText/AppText';
import { darkColors, lightColors, spacing } from '@/theme';
import { styles } from './SplashScreen.styles';

export interface SplashScreenProps {
  onAnimationComplete?: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onAnimationComplete }) => {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const theme = isDark ? darkColors : lightColors;

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
    ]).start(() => {
      if (onAnimationComplete) {
        onAnimationComplete();
      }
    });
  }, [fadeAnim, scaleAnim, onAnimationComplete]);

  return (
    <View
      style={[styles.container, { backgroundColor: isDark ? '#0A0A0A' : '#F9FAFB' }]}
      testID="splash-screen"
    >
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      {/* Main Brand Content Box */}
      <Animated.View
        style={[
          styles.brandBox,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        {/* Luxury Geometric Brand Emblem */}
        <View style={[styles.emblemBorder, { borderColor: theme.accent }]}>
          <View style={[styles.emblemInner, { backgroundColor: theme.primary }]} />
        </View>

        {/* Primary Brand Title */}
        <AppText
          align="center"
          color={theme.primary}
          style={styles.brandTitle}
          testID="splash-brand-title"
          variant="display"
          weight="900"
        >
          UNIQUEVASTRA
        </AppText>

        {/* Subtle Fashion Tagline */}
        <AppText
          align="center"
          color={theme.accent}
          style={styles.tagline}
          variant="caption"
          weight="700"
        >
          ELEVATED LUXURY STREETWEAR
        </AppText>
      </Animated.View>

      {/* Subtle Loading Footer */}
      <View style={styles.footer}>
        <ActivityIndicator color={theme.accent} size="small" />
        <AppText
          align="center"
          color={theme.textMuted}
          style={styles.footerText}
          variant="caption"
        >
          Fashion that defines you
        </AppText>
      </View>
    </View>
  );
};
