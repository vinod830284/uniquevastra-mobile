import React from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { LogOut } from 'lucide-react-native';
import { AppButton } from '@/shared/components/AppButton/AppButton';
import { useAuthStore } from '@/store';
import { colors, spacing } from '@/theme';
import { styles } from './LogoutButton.styles';

export const LogoutButton: React.FC = React.memo(() => {
  const logout = useAuthStore((state) => state.logout);

  const handleLogoutPress = () => {
    Alert.alert(
      'Account Logout',
      'Are you sure you want to log out of UniqueVastra?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => {
            logout();
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <AppButton
        leftIcon={<LogOut color={colors.error} size={18} />}
        size="lg"
        style={styles.btn}
        testID="profile-logout-btn"
        title="LOGOUT ACCOUNT"
        variant="outline"
        onPress={handleLogoutPress}
      />
    </View>
  );
});

LogoutButton.displayName = 'LogoutButton';
