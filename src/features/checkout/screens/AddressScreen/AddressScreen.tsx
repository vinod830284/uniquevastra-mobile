import React from 'react';
import { FlatList, View } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MapPin } from 'lucide-react-native';
import { styles } from './AddressScreen.styles';
import { AddressCard } from '../../components/AddressCard';
import { useAddresses } from '../../hooks/useAddresses';
import { Address } from '../../types';
import { MainStackParamList } from '@/app/navigation/types';
import { AppButton } from '@/shared/components/AppButton/AppButton';
import { AppHeader } from '@/shared/components/AppHeader/AppHeader';
import { AppScreen } from '@/shared/components/AppScreen/AppScreen';
import { AppText } from '@/shared/components/AppText/AppText';
import { EmptyState } from '@/shared/components/EmptyState/EmptyState';
import { colors } from '@/theme';

type RouteProps = RouteProp<MainStackParamList, 'AddressScreen'>;
type NavigationProp = NativeStackNavigationProp<MainStackParamList>;

export const AddressScreen: React.FC = () => {
  const route = useRoute<RouteProps>();
  const navigation = useNavigation<NavigationProp>();

  const {
    addresses,
    defaultAddressId,
    removeAddress,
    setDefaultAddress,
  } = useAddresses();

  const handleSelectAddress = (address: Address) => {
    setDefaultAddress(address.id);
    if (route.params?.onSelectAddress) {
      route.params.onSelectAddress(address);
    }
    navigation.goBack();
  };

  const handleAddNew = () => {
    navigation.navigate('AddAddressScreen');
  };

  const handleEdit = (address: Address) => {
    navigation.navigate('AddAddressScreen', { initialAddress: address });
  };

  return (
    <AppScreen edges={['top', 'left', 'right', 'bottom']}>
      <AppHeader
        showBack
        showCart={false}
        title="Saved Addresses"
        onBackPress={() => navigation.goBack()}
      />

      <View style={styles.container}>
        {addresses.length === 0 ? (
          <EmptyState
            actionTitle="Add New Address"
            icon={<MapPin color={colors.primary} size={36} />}
            subtitle="You don't have any saved delivery addresses yet."
            title="No Addresses Found"
            onActionPress={handleAddNew}
          />
        ) : (
          <FlatList
            ListHeaderComponent={
              <AppText color={colors.textSecondary} style={styles.headerSubtitle} variant="bodySmall">
                Select your preferred delivery destination
              </AppText>
            }
            contentContainerStyle={styles.listContent}
            data={addresses}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <AddressCard
                address={item}
                selected={item.id === defaultAddressId}
                onDelete={() => removeAddress(item.id)}
                onEdit={() => handleEdit(item)}
                onSelect={() => handleSelectAddress(item)}
              />
            )}
          />
        )}

        <View style={styles.bottomBar}>
          <AppButton
            size="lg"
            title="+ ADD NEW ADDRESS"
            variant="primary"
            onPress={handleAddNew}
          />
        </View>
      </View>
    </AppScreen>
  );
};
