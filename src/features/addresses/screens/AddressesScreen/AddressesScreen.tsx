import React from 'react';
import {
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MapPin, Plus } from 'lucide-react-native';
import { styles } from './AddressesScreen.styles';
import { RootStackParamList } from '@/app/navigation/types';
import { Badge } from '@/shared/components/Badge/Badge';
import { AppButton } from '@/shared/components/AppButton/AppButton';
import { AppHeader } from '@/shared/components/AppHeader/AppHeader';
import { useAuthStore } from '@/store';
import { colors } from '@/theme';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const AddressesScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { user } = useAuthStore();
  const addresses = user?.addresses || [];

  return (
    <View style={styles.container}>
      <AppHeader
        showBack
        title="Shipping Addresses"
        onBackPress={() => navigation.goBack()}
      />

      <FlatList
        contentContainerStyle={styles.listContent}
        data={addresses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.addressCard}>
            <View style={styles.cardHeader}>
              <View style={styles.titleRow}>
                <MapPin color={colors.primary} size={18} />
                <Text style={styles.addressType}>{item.type} Address</Text>
              </View>
              {item.isDefault && (
                <Badge label="DEFAULT" variant="accent" />
              )}
            </View>

            <Text style={styles.fullName}>{item.fullName}</Text>
            <Text style={styles.addressLine}>
              {item.streetAddress}, {item.apartment}
            </Text>
            <Text style={styles.addressLine}>
              {item.city}, {item.state} - {item.postalCode}
            </Text>
            <Text style={styles.phoneText}>Phone: {item.phone}</Text>

            <View style={styles.cardFooter}>
              <TouchableOpacity style={styles.actionBtn}>
                <Text style={styles.actionText}>Edit Address</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      <View style={styles.bottomSection}>
        <AppButton
          fullWidth
          leftIcon={<Plus color={colors.surface} size={18} />}
          title="Add New Address"
          onPress={() => {}}
        />
      </View>
    </View>
  );
};
