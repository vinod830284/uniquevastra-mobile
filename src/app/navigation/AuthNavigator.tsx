import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ScreenNames } from './screenNames';
import { AuthStackParamList } from './types';
import { LoginScreen } from '@/features/auth/screens/LoginScreen';
import { SignUpScreen } from '@/features/auth/screens/SignUpScreen';

const Stack = createNativeStackNavigator<AuthStackParamList>();

export const AuthNavigator: React.FC = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen component={LoginScreen} name={ScreenNames.LOGIN} />
      <Stack.Screen component={SignUpScreen} name={ScreenNames.REGISTER} />
    </Stack.Navigator>
  );
};
