import React from 'react';
import { ScrollView, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { FileText } from 'lucide-react-native';
import { styles } from './TermsScreen.styles';
import { AppHeader } from '@/shared/components/AppHeader/AppHeader';
import { AppScreen } from '@/shared/components/AppScreen/AppScreen';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors } from '@/theme';

export const TermsScreen: React.FC = () => {
  const navigation = useNavigation();

  return (
    <AppScreen edges={['top', 'left', 'right']}>
      <AppHeader
        showBack
        showCart={false}
        title="Terms & Conditions"
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.card}>
          <FileText color={colors.primary} size={32} />
          <AppText style={styles.title} variant="h2" weight="800">
            Terms of Service
          </AppText>
          <AppText color={colors.textMuted} variant="caption">
            Effective Date: August 15, 2026
          </AppText>

          <AppText color={colors.textSecondary} style={styles.bodyText} variant="bodySmall">
            Welcome to UniqueVastra. By accessing or using our mobile application, you agree to comply with our terms regarding ordering, pricing, shipping, and apparel returns.
          </AppText>

          <AppText style={styles.heading} variant="subtitle" weight="700">
            1. Apparel Availability & Pricing
          </AppText>
          <AppText color={colors.textSecondary} style={styles.bodyText} variant="bodySmall">
            All prices are in INR (₹) and inclusive of applicable taxes. Stock availability is subject to change without prior notice for limited edition drops.
          </AppText>

          <AppText style={styles.heading} variant="subtitle" weight="700">
            2. Intellectual Property
          </AppText>
          <AppText color={colors.textSecondary} style={styles.bodyText} variant="bodySmall">
            UniqueVastra logos, graphics, and apparel designs are protected trademark assets of UniqueVastra Brand Ltd.
          </AppText>
        </View>
      </ScrollView>
    </AppScreen>
  );
};
