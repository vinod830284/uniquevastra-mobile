import React from 'react';
import { StyleSheet, View } from 'react-native';
import { MessageSquarePlus } from 'lucide-react-native';
import { AppButton } from '@/shared/components/AppButton/AppButton';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './ReviewEmptyState.styles';

export interface ReviewEmptyStateProps {
  onWriteReview: () => void;
}

export const ReviewEmptyState: React.FC<ReviewEmptyStateProps> = React.memo(
  ({ onWriteReview }) => {
    return (
      <View style={styles.card}>
        <MessageSquarePlus color={colors.primary} size={42} />
        <AppText style={styles.title} variant="h3" weight="800">
          No Reviews Yet
        </AppText>
        <AppText color={colors.textSecondary} style={styles.subtitle} variant="bodySmall">
          Be the first to share your fitting experience & review this product!
        </AppText>

        <AppButton
          size="md"
          title="WRITE A REVIEW"
          variant="primary"
          onPress={onWriteReview}
        />
      </View>
    );
  }
);

ReviewEmptyState.displayName = 'ReviewEmptyState';
