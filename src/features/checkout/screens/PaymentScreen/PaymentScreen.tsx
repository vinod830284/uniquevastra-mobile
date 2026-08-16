import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ShieldCheck } from 'lucide-react-native';
import { styles } from './PaymentScreen.styles';
import { PaymentMethodCard } from '../../components/PaymentMethodCard';
import { MOCK_PAYMENT_METHODS } from '../../data/mockPaymentMethods';
import { PaymentMethod } from '../../types';
import { MainStackParamList } from '@/app/navigation/types';
import { AppButton } from '@/shared/components/AppButton/AppButton';
import { AppHeader } from '@/shared/components/AppHeader/AppHeader';
import { AppScreen } from '@/shared/components/AppScreen/AppScreen';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors } from '@/theme';

type RouteProps = RouteProp<MainStackParamList, 'PaymentScreen'>;
type NavigationProp = NativeStackNavigationProp<MainStackParamList>;

export const PaymentScreen: React.FC = () => {
  const route = useRoute<RouteProps>();
  const navigation = useNavigation<NavigationProp>();

  const [selectedId, setSelectedId] = useState<string>(
    route.params?.selectedMethod || MOCK_PAYMENT_METHODS[0].id
  );

  const handleSelect = (method: PaymentMethod) => {
    setSelectedId(method.id);
    if (route.params?.onSelectMethod) {
      route.params.onSelectMethod(method.id);
    }
  };

  const handleConfirm = () => {
    navigation.goBack();
  };

  return (
    <AppScreen edges={['top', 'left', 'right', 'bottom']}>
      <AppHeader
        showBack
        showCart={false}
        title="Payment Methods"
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <AppText style={styles.sectionTitle} variant="subtitle" weight="700">
          SELECT PAYMENT METHOD
        </AppText>

        {MOCK_PAYMENT_METHODS.map((method) => (
          <PaymentMethodCard
            key={method.id}
            method={method}
            selected={method.id === selectedId}
            onSelect={() => handleSelect(method)}
          />
        ))}

        <View style={styles.securityBox}>
          <ShieldCheck color={colors.accent} size={20} />
          <AppText color={colors.textSecondary} style={styles.securityText} variant="caption">
            100% Payment Protection & 256-bit SSL Encrypted Transaction. Mock UI mode.
          </AppText>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <AppButton
          size="lg"
          title="CONFIRM PAYMENT METHOD"
          variant="primary"
          onPress={handleConfirm}
        />
      </View>
    </AppScreen>
  );
};
