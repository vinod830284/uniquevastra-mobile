import React, { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { Mail } from 'lucide-react-native';
import { AppButton } from '@/shared/components/AppButton/AppButton';
import { AppInput } from '@/shared/components/AppInput/AppInput';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './NewsletterSection.styles';

export const NewsletterSection: React.FC = React.memo(() => {
  const [email, setEmail] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [subscribed, setSubscribed] = useState<boolean>(false);

  const handleSubscribe = () => {
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address');
      return;
    }

    setError('');
    setSubscribed(true);
    Alert.alert("You're on the list! 🎉", 'Thank you for subscribing to UniqueVastra drops.');
  };

  return (
    <View style={styles.card}>
      <Mail color={colors.primary} size={28} />
      <AppText style={styles.title} variant="h3" weight="800">
        STAY IN THE LOOP
      </AppText>
      <AppText color={colors.textSecondary} style={styles.subtitle} variant="bodySmall">
        Subscribe to receive early access to limited drops, seasonal sales & streetwear events.
      </AppText>

      {subscribed ? (
        <View style={styles.successBox}>
          <AppText color={colors.success} variant="bodySmall" weight="700">
            ✓ You're on the exclusive drop list!
          </AppText>
        </View>
      ) : (
        <View style={styles.formCol}>
          <AppInput
            autoCapitalize="none"
            error={error}
            keyboardType="email-address"
            placeholder="Enter your email address"
            value={email}
            onChangeText={setEmail}
          />
          <AppButton
            size="md"
            title="SUBSCRIBE NOW"
            variant="primary"
            onPress={handleSubscribe}
          />
        </View>
      )}
    </View>
  );
});

NewsletterSection.displayName = 'NewsletterSection';
