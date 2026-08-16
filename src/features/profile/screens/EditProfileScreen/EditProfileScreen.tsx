import React, { useState } from 'react';
import { Alert, ScrollView, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { styles } from './EditProfileScreen.styles';
import { useProfile } from '../../hooks/useProfile';
import { MainStackParamList } from '@/app/navigation/types';
import { AppButton } from '@/shared/components/AppButton/AppButton';
import { AppHeader } from '@/shared/components/AppHeader/AppHeader';
import { AppInput } from '@/shared/components/AppInput/AppInput';
import { AppScreen } from '@/shared/components/AppScreen/AppScreen';
import { showToast } from '@/shared/utils/toast';

type NavigationProp = NativeStackNavigationProp<MainStackParamList>;

export const EditProfileScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { user, updateProfile } = useProfile();

  const [firstName, setFirstName] = useState<string>(user?.firstName || '');
  const [lastName, setLastName] = useState<string>(user?.lastName || '');
  const [phoneNumber, setPhoneNumber] = useState<string>(user?.phoneNumber || '');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!firstName.trim()) newErrors.firstName = 'First name is required';
    if (!lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!phoneNumber.trim() || phoneNumber.trim().length < 10) {
      newErrors.phoneNumber = 'Valid 10-digit phone number is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;

    updateProfile({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      phoneNumber: phoneNumber.trim(),
    });

    showToast.success('Profile Updated 🎉', {
      description: 'Your profile details have been saved successfully.',
    });
    navigation.goBack();
  };

  return (
    <AppScreen edges={['top', 'left', 'right', 'bottom']}>
      <AppHeader
        showBack
        showCart={false}
        title="Edit Profile"
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <AppInput
          error={errors.firstName}
          label="FIRST NAME *"
          placeholder="e.g. Vinod"
          value={firstName}
          onChangeText={setFirstName}
        />

        <AppInput
          error={errors.lastName}
          label="LAST NAME *"
          placeholder="e.g. Kumar"
          value={lastName}
          onChangeText={setLastName}
        />

        <AppInput
          editable={false}
          label="EMAIL ADDRESS (READ-ONLY)"
          value={user?.email || 'vinod@example.com'}
        />

        <AppInput
          error={errors.phoneNumber}
          keyboardType="phone-pad"
          label="PHONE NUMBER *"
          maxLength={10}
          placeholder="10-digit mobile number"
          value={phoneNumber}
          onChangeText={setPhoneNumber}
        />
      </ScrollView>

      <View style={styles.bottomBar}>
        <AppButton
          size="lg"
          title="SAVE PROFILE CHANGES"
          variant="primary"
          onPress={handleSave}
        />
      </View>
    </AppScreen>
  );
};
