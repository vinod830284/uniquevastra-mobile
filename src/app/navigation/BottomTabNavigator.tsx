import React from 'react';
import { Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Grid, Home, Package, User } from 'lucide-react-native';
import { ScreenNames } from './screenNames';
import { BottomTabParamList } from './types';
import { CategoriesScreen } from '@/features/categories/screens/CategoriesScreen';
import { HomeScreen } from '@/features/home/screens/HomeScreen';
import { OrdersScreen } from '@/features/orders/screens/OrdersScreen';
import { ProfileScreen } from '@/features/profile/screens/ProfileScreen';
import { colors } from '@/theme';

const Tab = createBottomTabNavigator<BottomTabParamList>();

export const BottomTabNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.gray500,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          height: Platform.OS === 'ios' ? 88 : 72,
          paddingBottom: Platform.OS === 'ios' ? 24 : 12,
          paddingTop: 8,
          elevation: 10,
          shadowColor: '#000000',
          shadowOffset: { width: 0, height: -3 },
          shadowOpacity: 0.06,
          shadowRadius: 6,
        },
        tabBarItemStyle: {
          paddingVertical: 2,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '700',
          letterSpacing: 0.3,
          marginTop: 3,
        },
      }}
    >
      <Tab.Screen
        component={HomeScreen}
        name={ScreenNames.TAB_HOME}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color }) => <Home color={color} size={24} />,
        }}
      />
      <Tab.Screen
        component={CategoriesScreen}
        name={ScreenNames.TAB_CATEGORIES}
        options={{
          tabBarLabel: 'Categories',
          tabBarIcon: ({ color }) => <Grid color={color} size={24} />,
        }}
      />
      <Tab.Screen
        component={OrdersScreen}
        name={ScreenNames.TAB_ORDERS}
        options={{
          tabBarLabel: 'Orders',
          tabBarIcon: ({ color }) => <Package color={color} size={24} />,
        }}
      />
      <Tab.Screen
        component={ProfileScreen}
        name={ScreenNames.TAB_PROFILE}
        options={{
          tabBarLabel: 'Account',
          tabBarIcon: ({ color }) => <User color={color} size={24} />,
        }}
      />
    </Tab.Navigator>
  );
};
