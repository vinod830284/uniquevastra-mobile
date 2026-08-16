import React, { useState } from 'react';
import { ScrollView, Switch, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  Bell,
  Globe,
  HelpCircle,
  Info,
  Lock,
  MapPin,
  Moon,
  ShieldCheck,
  User,
} from 'lucide-react-native';
import { styles } from './SettingsScreen.styles';
import { ProfileMenuItem } from '../../components/ProfileMenuItem';
import { MainStackParamList } from '@/app/navigation/types';
import { AppHeader } from '@/shared/components/AppHeader/AppHeader';
import { AppScreen } from '@/shared/components/AppScreen/AppScreen';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors } from '@/theme';

type NavigationProp = NativeStackNavigationProp<MainStackParamList>;

export const SettingsScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [pushEnabled, setPushEnabled] = useState<boolean>(true);

  return (
    <AppScreen edges={['top', 'left', 'right']}>
      <AppHeader
        showBack
        showCart={false}
        title="App Settings"
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* ACCOUNT SECTION */}
        <AppText style={styles.sectionTitle} variant="subtitle" weight="700">
          ACCOUNT
        </AppText>
        <View style={styles.cardGroup}>
          <ProfileMenuItem
            icon={<User color={colors.primary} size={18} />}
            title="Edit Personal Information"
            onPress={() => navigation.navigate('EditProfileScreen')}
          />
          <ProfileMenuItem
            isLast
            icon={<MapPin color={colors.primary} size={18} />}
            title="Saved Delivery Addresses"
            onPress={() => navigation.navigate('AddressScreen')}
          />
        </View>

        {/* PREFERENCES SECTION */}
        <AppText style={styles.sectionTitle} variant="subtitle" weight="700">
          PREFERENCES
        </AppText>
        <View style={styles.cardGroup}>
          <View style={styles.switchRow}>
            <View style={styles.switchLeft}>
              <Bell color={colors.primary} size={18} />
              <View style={styles.switchTextCol}>
                <AppText variant="bodySmall" weight="700">
                  Push Notifications
                </AppText>
                <AppText color={colors.textSecondary} variant="caption">
                  Receive order tracking & sale alerts
                </AppText>
              </View>
            </View>
            <Switch
              thumbColor={colors.surface}
              trackColor={{ false: colors.gray300, true: colors.primary }}
              value={pushEnabled}
              onValueChange={setPushEnabled}
            />
          </View>

          <View style={styles.switchRow}>
            <View style={styles.switchLeft}>
              <Moon color={colors.primary} size={18} />
              <View style={styles.switchTextCol}>
                <AppText variant="bodySmall" weight="700">
                  Dark Appearance
                </AppText>
                <AppText color={colors.textSecondary} variant="caption">
                  Sleek dark theme interface
                </AppText>
              </View>
            </View>
            <Switch
              thumbColor={colors.surface}
              trackColor={{ false: colors.gray300, true: colors.primary }}
              value={darkMode}
              onValueChange={setDarkMode}
            />
          </View>

          <ProfileMenuItem
            isLast
            icon={<Globe color={colors.primary} size={18} />}
            subtitle="English (US)"
            title="App Language"
            onPress={() => {}}
          />
        </View>

        {/* APP SECTION */}
        <AppText style={styles.sectionTitle} variant="subtitle" weight="700">
          APP & LEGAL
        </AppText>
        <View style={styles.cardGroup}>
          <ProfileMenuItem
            icon={<ShieldCheck color={colors.primary} size={18} />}
            title="Privacy Policy"
            onPress={() => navigation.navigate('PrivacyPolicyScreen')}
          />
          <ProfileMenuItem
            icon={<Lock color={colors.primary} size={18} />}
            title="Terms & Conditions"
            onPress={() => navigation.navigate('TermsScreen')}
          />
          <ProfileMenuItem
            isLast
            icon={<Info color={colors.primary} size={18} />}
            subtitle="Version 1.0.0 (Build 2026.08)"
            title="About UniqueVastra"
            onPress={() => {}}
          />
        </View>

        {/* SUPPORT SECTION */}
        <AppText style={styles.sectionTitle} variant="subtitle" weight="700">
          SUPPORT
        </AppText>
        <View style={styles.cardGroup}>
          <ProfileMenuItem
            isLast
            icon={<HelpCircle color={colors.primary} size={18} />}
            title="Help Center & Contact Support"
            onPress={() => navigation.navigate('HelpCenterScreen')}
          />
        </View>
      </ScrollView>
    </AppScreen>
  );
};
