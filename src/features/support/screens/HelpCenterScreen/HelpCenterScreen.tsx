import React from 'react';
import { ScrollView, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { HelpCircle, Mail, PhoneCall } from 'lucide-react-native';
import { styles } from './HelpCenterScreen.styles';
import { AppHeader } from '@/shared/components/AppHeader/AppHeader';
import { AppScreen } from '@/shared/components/AppScreen/AppScreen';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors } from '@/theme';

export const HelpCenterScreen: React.FC = () => {
  const navigation = useNavigation();

  return (
    <AppScreen edges={['top', 'left', 'right']}>
      <AppHeader
        showBack
        showCart={false}
        title="Help Center & FAQs"
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.banner}>
          <HelpCircle color={colors.accent} size={36} />
          <AppText style={styles.bannerTitle} variant="h2" weight="800">
            How can we help you?
          </AppText>
          <AppText color={colors.textSecondary} style={styles.bannerSub} variant="bodySmall">
            UniqueVastra Customer Experience Team is available 24/7.
          </AppText>
        </View>

        {/* Contact Options */}
        <View style={styles.contactRow}>
          <View style={styles.contactBox}>
            <PhoneCall color={colors.primary} size={22} />
            <AppText style={styles.contactTitle} variant="bodySmall" weight="700">
              Call Us
            </AppText>
            <AppText color={colors.textSecondary} variant="caption">
              1800-123-9999
            </AppText>
          </View>

          <View style={styles.contactBox}>
            <Mail color={colors.primary} size={22} />
            <AppText style={styles.contactTitle} variant="bodySmall" weight="700">
              Email Support
            </AppText>
            <AppText color={colors.textSecondary} variant="caption">
              support@uniquevastra.com
            </AppText>
          </View>
        </View>

        {/* FAQ List */}
        <AppText style={styles.sectionTitle} variant="subtitle" weight="700">
          FREQUENTLY ASKED QUESTIONS
        </AppText>

        <View style={styles.faqCard}>
          <AppText variant="bodySmall" weight="700">
            What is the delivery timeline for orders?
          </AppText>
          <AppText color={colors.textSecondary} style={styles.faqAns} variant="caption">
            Standard delivery takes 3–5 business days across India. Express Air shipments are delivered in 1–2 business days.
          </AppText>
        </View>

        <View style={styles.faqCard}>
          <AppText variant="bodySmall" weight="700">
            What is the 7-day exchange policy?
          </AppText>
          <AppText color={colors.textSecondary} style={styles.faqAns} variant="caption">
            We offer hassle-free size and product replacements within 7 days of delivery.
          </AppText>
        </View>

        <View style={styles.faqCard}>
          <AppText variant="bodySmall" weight="700">
            How do I wash oversized French Terry cotton?
          </AppText>
          <AppText color={colors.textSecondary} style={styles.faqAns} variant="caption">
            Machine wash cool gentle cycle, inside out with dark colors. Do not tumble dry or bleach.
          </AppText>
        </View>
      </ScrollView>
    </AppScreen>
  );
};
