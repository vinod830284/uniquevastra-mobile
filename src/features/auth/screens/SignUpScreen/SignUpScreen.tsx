import React, { useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { styles } from './SignUpScreen.styles';
import { AuthStackParamList } from '@/app/navigation/types';
import { AppButton } from '@/shared/components/AppButton/AppButton';
import { AppInput } from '@/shared/components/AppInput/AppInput';
import { AppScreen } from '@/shared/components/AppScreen/AppScreen';
import { AppText } from '@/shared/components/AppText/AppText';
import { showToast } from '@/shared/utils/toast';
import { useAuthStore } from '@/store';
import { colors } from '@/theme';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export const SignUpScreen: React.FC<Props> = ({ navigation }) => {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [formError, setFormError] = useState<string | null>(null);

  const { register, isLoading } = useAuthStore();

  const validateForm = (): boolean => {
    if (!name.trim()) {
      setFormError('Please enter your full name.');
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return false;
    }

    const cleanPhone = phone.replace(/[^0-9+]/g, '');
    if (!cleanPhone || cleanPhone.length < 10) {
      setFormError('Please enter a valid 10-digit phone number.');
      return false;
    }

    if (!password || password.length < 6) {
      setFormError('Password must be at least 6 characters long.');
      return false;
    }

    if (password !== confirmPassword) {
      setFormError('Passwords do not match. Please re-enter.');
      return false;
    }

    return true;
  };

  const handleRegister = async () => {
    setFormError(null);
    if (!validateForm()) {
      showToast.error('Validation Error', {
        description: 'Please fix the form errors before proceeding.',
      });
      return;
    }

    const formattedPhone = phone.startsWith('+91') ? phone : `+91${phone.replace(/[^0-9]/g, '')}`;
    const res = await register(name.trim(), email.trim(), password, formattedPhone);

    if (res.success) {
      showToast.success('Account Created 🎉', {
        description: 'Welcome to UniqueVastra luxury streetwear.',
      });
    } else if (res.error) {
      setFormError(res.error);
      showToast.error('Registration Failed', {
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
            CREATE YOUR LUXURY ACCOUNT
          </AppText>
        </View>

        <View style={styles.form}>
          <AppText style={styles.title} variant="h2" weight="700">
            Create Account
          </AppText>
          <AppText color={colors.textSecondary} style={styles.subtitle} variant="body">
            Join UniqueVastra for exclusive drops, orders & early access.
          </AppText>

          {formError && (
            <View style={styles.errorBox}>
              <AppText color={colors.error} variant="bodySmall" weight="700">
                ⚠️ {formError}
              </AppText>
            </View>
          )}

          <AppInput
            autoCapitalize="words"
            label="FULL NAME"
            placeholder="John Doe"
            testID="signup-name-input"
            value={name}
            onChangeText={setName}
          />

          <AppInput
            autoCapitalize="none"
            keyboardType="email-address"
            label="EMAIL ADDRESS"
            placeholder="john@example.com"
            testID="signup-email-input"
            value={email}
            onChangeText={setEmail}
          />

          <AppInput
            keyboardType="phone-pad"
            label="PHONE NUMBER"
            placeholder="9876543210"
            testID="signup-phone-input"
            value={phone}
            onChangeText={setPhone}
          />

          <AppInput
            secureTextEntry
            label="PASSWORD"
            placeholder="••••••••"
            testID="signup-password-input"
            value={password}
            onChangeText={setPassword}
          />

          <AppInput
            secureTextEntry
            label="CONFIRM PASSWORD"
            placeholder="••••••••"
            testID="signup-confirm-password-input"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />

          <AppButton
            fullWidth
            loading={isLoading}
            size="lg"
            style={styles.btn}
            testID="signup-submit-btn"
            title="CREATE ACCOUNT"
            onPress={handleRegister}
          />

          <TouchableOpacity
            style={styles.linkContainer}
            testID="login-nav-link"
            onPress={() => navigation.navigate('Login')}
          >
            <AppText align="center" color={colors.textSecondary} variant="bodySmall">
              Already have an account?{' '}
              <AppText color={colors.primary} weight="700">
                Sign In
              </AppText>
            </AppText>
          </TouchableOpacity>
        </View>
      </View>
    </AppScreen>
  );
};
