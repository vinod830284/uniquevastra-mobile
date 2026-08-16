import React, { useState } from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { CheckCircle2, MapPin, Truck, XCircle } from 'lucide-react-native';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './DeliveryChecker.styles';

export interface DeliveryCheckerProps {
  onCheckPinCode?: (pinCode: string) => Promise<boolean>;
}

export const DeliveryChecker: React.FC<DeliveryCheckerProps> = React.memo(
  ({ onCheckPinCode }) => {
    const [pinCode, setPinCode] = useState<string>('560038');
    const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [message, setMessage] = useState<string>('');

    const handleCheck = async () => {
      if (!pinCode.trim() || pinCode.trim().length < 6) {
        setStatus('error');
        setMessage('Please enter a valid 6-digit PIN code.');
        return;
      }

      if (onCheckPinCode) {
        const ok = await onCheckPinCode(pinCode);
        if (ok) {
          setStatus('success');
          setMessage(`Express Delivery available to ${pinCode} in 3 business days.`);
        } else {
          setStatus('error');
          setMessage(`Delivery currently unavailable for ${pinCode}.`);
        }
      } else {
        // Mock fallback check
        if (pinCode.startsWith('0')) {
          setStatus('error');
          setMessage(`Delivery currently unavailable for PIN code ${pinCode}.`);
        } else {
          setStatus('success');
          setMessage(`Express Delivery available to ${pinCode} in 2–3 business days.`);
        }
      }
    };

    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Truck color={colors.primary} size={18} />
          <AppText style={styles.headerTitle} variant="bodySmall" weight="700">
            CHECK DELIVERY & COD
          </AppText>
        </View>

        <View style={styles.inputRow}>
          <View style={styles.inputWrapper}>
            <MapPin color={colors.gray400} size={18} style={styles.pinIcon} />
            <TextInput
              keyboardType="number-pad"
              maxLength={6}
              placeholder="Enter 6-digit PIN Code"
              placeholderTextColor={colors.gray400}
              style={styles.input}
              value={pinCode}
              onChangeText={(text) => {
                setPinCode(text);
                setStatus('idle');
              }}
            />
          </View>

          <TouchableOpacity
            activeOpacity={0.8}
            accessibilityLabel="Check delivery availability"
            accessibilityRole="button"
            style={styles.checkBtn}
            onPress={handleCheck}
          >
            <AppText color={colors.surface} variant="caption" weight="700">
              CHECK
            </AppText>
          </TouchableOpacity>
        </View>

        {status === 'success' && (
          <View style={styles.statusBox}>
            <CheckCircle2 color={colors.success} size={16} />
            <AppText color={colors.success} style={styles.statusText} variant="caption" weight="600">
              {message}
            </AppText>
          </View>
        )}

        {status === 'error' && (
          <View style={styles.statusBox}>
            <XCircle color={colors.error} size={16} />
            <AppText color={colors.error} style={styles.statusText} variant="caption" weight="600">
              {message}
            </AppText>
          </View>
        )}
      </View>
    );
  }
);

DeliveryChecker.displayName = 'DeliveryChecker';
