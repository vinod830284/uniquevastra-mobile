import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Bell } from 'lucide-react-native';
import { AppButton } from '@/shared/components/AppButton/AppButton';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, spacing } from '@/theme';
import { styles } from './EmptyNotifications.styles';

export interface EmptyNotificationsProps {
  onExplore: () => void;
}

export const EmptyNotifications: React.FC<EmptyNotificationsProps> = React.memo(
  ({ onExplore }) => {
    return (
      <View style={styles.container}>
        <View style={styles.iconCircle}>
          <Bell color={colors.primary} size={42} />
        </View>

        <AppText style={styles.title} variant="h2" weight="800">
          No Notifications Yet
        </AppText>

        <AppText color={colors.textSecondary} style={styles.subtitle} variant="body">
          You're all caught up! Order updates and new streetwear drop notifications will appear here.
        </AppText>

        <AppButton
          size="lg"
          style={styles.ctaBtn}
          title="EXPLORE COLLECTION"
          variant="primary"
          onPress={onExplore}
        />
      </View>
    );
  }
);

EmptyNotifications.displayName = 'EmptyNotifications';
