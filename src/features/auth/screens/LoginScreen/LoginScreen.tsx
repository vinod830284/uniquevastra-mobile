import React, { useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { styles } from './LoginScreen.styles';
import { AuthStackParamList } from '@/app/navigation/types';
import { AppButton } from '@/shared/components/AppButton/AppButton';
import { AppInput } from '@/shared/components/AppInput/AppInput';
import { AppScreen } from '@/shared/components/AppScreen/AppScreen';
import { AppText } from '@/shared/components/AppText/AppText';
import { showToast } from '@/shared/utils/toast';
import { useAuthStore } from '@/store';
import { colors } from '@/theme';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const [email, setEmail] = useState<string>('customer@uniquevastra.com');
  const [password, setPassword] = useState<string>('CustomerPass@123');
  const { login, isLoading } = useAuthStore();

  const handleLogin = async () => {
    const res = await login(email, password);
    if (res.success) {
      showToast.success('Welcome back to UniqueVastra! 🎉', {
        description: 'Successfully signed in to your account.',
      });
    } else if (res.error) {
      showToast.error('Authentication Failed', {
        description: res.error,
      });
    }
  };

  return (
    <AppScreen keyboardAvoiding scrollable backgroundColor={colors.surface}>
      <View style={styles.container}>
        <View style={styles.brandHeader}>
          <AppText align="center" style={styles.brandTitle} variant="display" weight="900">
            UNIQUEVASTRA
          </AppText>
          <AppText align="center" color={colors.accent} style={styles.brandSubtitle} variant="caption" weight="700">
            ELEVATED LUXURY STREETWEAR
          </AppText>
        </View>

        <View style={styles.form}>
          <AppText style={styles.title} variant="h2" weight="700">
            Welcome Back
          </AppText>
          <AppText color={colors.textSecondary} style={styles.subtitle} variant="body">
            Sign in to access your saved favorites & drops.
          </AppText>

          <AppInput
            autoCapitalize="none"
            keyboardType="email-address"
            label="EMAIL ADDRESS"
            placeholder="customer@uniquevastra.com"
            testID="login-email-input"
            value={email}
            onChangeText={setEmail}
          />

          <AppInput
            secureTextEntry
            label="PASSWORD"
            placeholder="••••••••"
            testID="login-password-input"
            value={password}
            onChangeText={setPassword}
          />

          <AppButton
            fullWidth
            loading={isLoading}
            size="lg"
            style={styles.btn}
            testID="login-submit-btn"
            title="SIGN IN"
            onPress={handleLogin}
          />

          <TouchableOpacity
            style={styles.linkContainer}
            testID="signup-nav-link"
            onPress={() => navigation.navigate('Register')}
          >
            <AppText align="center" color={colors.textSecondary} variant="bodySmall">
              Don't have an account?{' '}
              <AppText color={colors.primary} weight="700">
                Sign Up
              </AppText>
            </AppText>
          </TouchableOpacity>
        </View>
      </View>
    </AppScreen>
  );
};
