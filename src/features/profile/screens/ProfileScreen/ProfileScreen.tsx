import React from 'react';
import { ScrollView, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  Bell,
  FileText,
  Heart,
  HelpCircle,
  MapPin,
  Package,
  Settings,
  ShieldCheck,
} from 'lucide-react-native';
import { styles } from './ProfileScreen.styles';
import { LogoutButton } from '../../components/LogoutButton';
import { ProfileHeader } from '../../components/ProfileHeader';
import { ProfileMenuItem } from '../../components/ProfileMenuItem';
import { useProfile } from '../../hooks/useProfile';
import { ScreenNames } from '@/app/navigation/screenNames';
import { MainStackParamList } from '@/app/navigation/types';
import { useNotifications } from '@/features/notifications/hooks/useNotifications';
import { AppHeader } from '@/shared/components/AppHeader/AppHeader';
import { AppScreen } from '@/shared/components/AppScreen/AppScreen';
import { AppText } from '@/shared/components/AppText/AppText';
import { useCartStore, useWishlistStore } from '@/store';
import { colors } from '@/theme';

type NavigationProp = NativeStackNavigationProp<MainStackParamList>;

export const ProfileScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { user, fullName, initials } = useProfile();
  const wishlistCount = useWishlistStore((state) => state.getItemCount());
  const cartCount = useCartStore((state) => state.getItemCount());
  const { unreadCount } = useNotifications();

  return (
    <AppScreen edges={['top', 'left', 'right']}>
      <AppHeader
        cartCount={cartCount}
        showCart
        showWishlist
        wishlistCount={wishlistCount}
        onCartPress={() => navigation.navigate(ScreenNames.CART)}
        onWishlistPress={() => navigation.navigate(ScreenNames.WISHLIST)}
      />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Profile Header */}
        <ProfileHeader
          email={user?.email || 'vinod@example.com'}
          fullName={fullName}
          initials={initials}
          onEditPress={() => navigation.navigate(ScreenNames.EDIT_PROFILE)}
        />

        {/* SECTION 1: SHOPPING */}
        <AppText style={styles.sectionTitle} variant="subtitle" weight="700">
          MY SHOPPING ACCOUNT
        </AppText>
        <View style={styles.cardGroup}>
          <ProfileMenuItem
            icon={<Package color={colors.primary} size={18} />}
            subtitle="Track, view or return past orders"
            title="My Orders"
            onPress={() => navigation.navigate(ScreenNames.MAIN_TABS, { screen: ScreenNames.TAB_ORDERS })}
          />
          <ProfileMenuItem
            icon={<MapPin color={colors.primary} size={18} />}
            subtitle="Manage delivery addresses"
            title="Saved Addresses"
            onPress={() => navigation.navigate(ScreenNames.ADDRESS)}
          />
          <ProfileMenuItem
            isLast
            badgeCount={wishlistCount}
            icon={<Heart color={colors.accent} size={18} />}
            subtitle="Saved apparel & items"
            title="My Wishlist"
            onPress={() => navigation.navigate(ScreenNames.WISHLIST)}
          />
        </View>

        {/* SECTION 2: PREFERENCES & NOTIFICATIONS */}
        <AppText style={styles.sectionTitle} variant="subtitle" weight="700">
          PREFERENCES
        </AppText>
        <View style={styles.cardGroup}>
          <ProfileMenuItem
            badgeCount={unreadCount}
            icon={<Bell color={colors.primary} size={18} />}
            subtitle="Order updates & promotional alerts"
            title="Notifications"
            onPress={() => navigation.navigate(ScreenNames.NOTIFICATIONS)}
          />
          <ProfileMenuItem
            isLast
            icon={<Settings color={colors.primary} size={18} />}
            subtitle="App theme, push settings & version"
            title="Settings"
            onPress={() => navigation.navigate(ScreenNames.SETTINGS)}
          />
        </View>

        {/* SECTION 3: SUPPORT & LEGAL */}
        <AppText style={styles.sectionTitle} variant="subtitle" weight="700">
          SUPPORT & LEGAL
        </AppText>
        <View style={styles.cardGroup}>
          <ProfileMenuItem
            icon={<HelpCircle color={colors.primary} size={18} />}
            title="Help Center & FAQs"
            onPress={() => navigation.navigate(ScreenNames.HELP_CENTER)}
          />
          <ProfileMenuItem
            icon={<ShieldCheck color={colors.primary} size={18} />}
            title="Privacy Policy"
            onPress={() => navigation.navigate(ScreenNames.PRIVACY_POLICY)}
          />
          <ProfileMenuItem
            isLast
            icon={<FileText color={colors.primary} size={18} />}
            title="Terms & Conditions"
            onPress={() => navigation.navigate(ScreenNames.TERMS)}
          />
        </View>

        {/* SECTION 4: LOGOUT */}
        <LogoutButton />
      </ScrollView>
    </AppScreen>
  );
};
