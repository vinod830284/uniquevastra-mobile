import React from 'react';
import { ScrollView, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ShieldCheck } from 'lucide-react-native';
import { styles } from './PrivacyPolicyScreen.styles';
import { AppHeader } from '@/shared/components/AppHeader/AppHeader';
import { AppScreen } from '@/shared/components/AppScreen/AppScreen';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors } from '@/theme';

export const PrivacyPolicyScreen: React.FC = () => {
  const navigation = useNavigation();

  return (
    <AppScreen edges={['top', 'left', 'right']}>
      <AppHeader
        showBack
        showCart={false}
        title="Privacy Policy"
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.card}>
          <ShieldCheck color={colors.accent} size={32} />
          <AppText style={styles.title} variant="h2" weight="800">
            UniqueVastra Privacy Policy
          </AppText>
          <AppText color={colors.textMuted} variant="caption">
            Last Updated: August 15, 2026
          </AppText>
          <AppText color={colors.textSecondary} style={styles.bodyText} variant="bodySmall">
            UniqueVastra respects your privacy. We collect personal information (name, address, email, phone) solely to fulfill apparel orders, provide tracking updates, and improve your shopping experience.
          </AppText>

          <AppText style={styles.heading} variant="subtitle" weight="700">
            1. Information Collection
          </AppText>
          <AppText color={colors.textSecondary} style={styles.bodyText} variant="bodySmall">
            We store shipping addresses, bag items, and preference settings locally on your device for fast performance. No sensitive payment credentials are saved on local servers.
          </AppText>

          <AppText style={styles.heading} variant="subtitle" weight="700">
            2. Data Security
          </AppText>
          <AppText color={colors.textSecondary} style={styles.bodyText} variant="bodySmall">
            All user transactions use 256-bit SSL encryption. We do not sell or share customer personal data with third-party advertising brokers.
          </AppText>
        </View>
      </ScrollView>
    </AppScreen>
  );
};
