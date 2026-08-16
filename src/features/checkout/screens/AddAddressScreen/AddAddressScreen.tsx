import React, { useState } from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { styles } from './AddAddressScreen.styles';
import { useAddresses } from '../../hooks/useAddresses';
import { AddressType } from '../../types';
import { MainStackParamList } from '@/app/navigation/types';
import { AppButton } from '@/shared/components/AppButton/AppButton';
import { AppHeader } from '@/shared/components/AppHeader/AppHeader';
import { AppInput } from '@/shared/components/AppInput/AppInput';
import { AppScreen } from '@/shared/components/AppScreen/AppScreen';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors } from '@/theme';

type RouteProps = RouteProp<MainStackParamList, 'AddAddressScreen'>;
type NavigationProp = NativeStackNavigationProp<MainStackParamList>;

export const AddAddressScreen: React.FC = () => {
  const route = useRoute<RouteProps>();
  const navigation = useNavigation<NavigationProp>();
  const { addAddress, updateAddress } = useAddresses();

  const initial = route.params?.initialAddress;

  const [fullName, setFullName] = useState<string>(initial?.fullName || '');
  const [phoneNumber, setPhoneNumber] = useState<string>(initial?.phoneNumber || '');
  const [addressLine1, setAddressLine1] = useState<string>(initial?.addressLine1 || '');
  const [addressLine2, setAddressLine2] = useState<string>(initial?.addressLine2 || '');
  const [city, setCity] = useState<string>(initial?.city || '');
  const [state, setState] = useState<string>(initial?.state || '');
  const [postalCode, setPostalCode] = useState<string>(initial?.postalCode || '');
  const [landmark, setLandmark] = useState<string>(initial?.landmark || '');
  const [addressType, setAddressType] = useState<AddressType>(initial?.addressType || 'Home');
  const [isDefault, setIsDefault] = useState<boolean>(initial?.isDefault ?? true);

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!fullName.trim()) newErrors.fullName = 'Full Name is required';
    if (!phoneNumber.trim() || phoneNumber.trim().length < 10) {
      newErrors.phoneNumber = 'Valid 10-digit phone number is required';
    }
    if (!addressLine1.trim()) newErrors.addressLine1 = 'Flat / House / Building details required';
    if (!city.trim()) newErrors.city = 'City is required';
    if (!state.trim()) newErrors.state = 'State is required';
    if (!postalCode.trim() || postalCode.trim().length < 6) {
      newErrors.postalCode = 'Valid 6-digit postal code required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;

    if (initial?.id) {
      updateAddress(initial.id, {
        fullName: fullName.trim(),
        phoneNumber: phoneNumber.trim(),
        addressLine1: addressLine1.trim(),
        addressLine2: addressLine2.trim(),
        city: city.trim(),
        state: state.trim(),
        postalCode: postalCode.trim(),
        landmark: landmark.trim(),
        addressType,
        isDefault,
      });
    } else {
      addAddress({
        fullName: fullName.trim(),
        phoneNumber: phoneNumber.trim(),
        addressLine1: addressLine1.trim(),
        addressLine2: addressLine2.trim(),
        city: city.trim(),
        state: state.trim(),
        postalCode: postalCode.trim(),
        landmark: landmark.trim(),
        addressType,
        isDefault,
      });
    }

    navigation.goBack();
  };

  return (
    <AppScreen edges={['top', 'left', 'right', 'bottom']}>
      <AppHeader
        showBack
        showCart={false}
        title={initial ? 'Edit Address' : 'Add Delivery Address'}
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <AppInput
          error={errors.fullName}
          label="FULL NAME *"
          placeholder="e.g. Vinod Kumar"
          value={fullName}
          onChangeText={setFullName}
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

        <AppInput
          error={errors.addressLine1}
          label="FLAT, HOUSE NO., BUILDING *"
          placeholder="e.g. House No 1042, Sector 17"
          value={addressLine1}
          onChangeText={setAddressLine1}
        />

        <AppInput
          label="STREET, AREA, LOCALITY (OPTIONAL)"
          placeholder="e.g. Near Bridge Market"
          value={addressLine2}
          onChangeText={setAddressLine2}
        />

        <View style={styles.row}>
          <AppInput
            containerStyle={styles.halfInput}
            error={errors.city}
            label="CITY *"
            placeholder="e.g. Chandigarh"
            value={city}
            onChangeText={setCity}
          />
          <AppInput
            containerStyle={styles.halfInput}
            error={errors.state}
            label="STATE *"
            placeholder="e.g. Punjab"
            value={state}
            onChangeText={setState}
          />
        </View>

        <View style={styles.row}>
          <AppInput
            containerStyle={styles.halfInput}
            error={errors.postalCode}
            keyboardType="number-pad"
            label="POSTAL PIN CODE *"
            maxLength={6}
            placeholder="e.g. 160017"
            value={postalCode}
            onChangeText={setPostalCode}
          />
          <AppInput
            containerStyle={styles.halfInput}
            label="LANDMARK (OPTIONAL)"
            placeholder="e.g. Opp Cinema"
            value={landmark}
            onChangeText={setLandmark}
          />
        </View>

        {/* Address Type selector */}
        <View style={styles.typeSection}>
          <AppText style={styles.typeLabel} variant="caption" weight="700">
            SAVE ADDRESS AS
          </AppText>
          <View style={styles.typeRow}>
            {(['Home', 'Work', 'Other'] as AddressType[]).map((type) => {
              const isSelected = addressType === type;
              return (
                <TouchableOpacity
                  key={type}
                  activeOpacity={0.8}
                  style={[
                    styles.typeChip,
                    isSelected ? styles.typeChipSelected : null,
                  ]}
                  onPress={() => setAddressType(type)}
                >
                  <AppText
                    color={isSelected ? colors.surface : colors.textPrimary}
                    variant="caption"
                    weight={isSelected ? '700' : '600'}
                  >
                    {type}
                  </AppText>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Default address toggle */}
        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.defaultCheckRow}
          onPress={() => setIsDefault(!isDefault)}
        >
          <View style={[styles.checkbox, isDefault ? styles.checkboxChecked : null]} />
          <AppText style={styles.defaultCheckLabel} variant="bodySmall">
            Make this my default delivery address
          </AppText>
        </TouchableOpacity>
      </ScrollView>

      <View style={styles.bottomBar}>
        <AppButton
          size="lg"
          title={initial ? 'SAVE CHANGES' : 'SAVE ADDRESS'}
          variant="primary"
          onPress={handleSave}
        />
      </View>
    </AppScreen>
  );
};
