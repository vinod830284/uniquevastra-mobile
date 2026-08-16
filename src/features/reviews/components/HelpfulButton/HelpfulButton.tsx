import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { ThumbsUp } from 'lucide-react-native';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './HelpfulButton.styles';

export interface HelpfulButtonProps {
  helpfulCount: number;
  isHelpful?: boolean;
  onPress: () => void;
}

export const HelpfulButton: React.FC<HelpfulButtonProps> = React.memo(
  ({ helpfulCount, isHelpful = false, onPress }) => {
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        accessibilityLabel={`Mark review helpful (${helpfulCount})`}
        accessibilityRole="button"
        style={[styles.button, isHelpful ? styles.buttonActive : null]}
        onPress={onPress}
      >
        <ThumbsUp
          color={isHelpful ? colors.primary : colors.gray500}
          size={14}
        />
        <AppText
          color={isHelpful ? colors.primary : colors.gray500}
          style={styles.text}
          variant="caption"
          weight={isHelpful ? '700' : '500'}
        >
          Helpful ({helpfulCount})
        </AppText>
      </TouchableOpacity>
    );
  }
);

HelpfulButton.displayName = 'HelpfulButton';
