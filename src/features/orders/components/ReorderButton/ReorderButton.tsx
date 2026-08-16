import React from 'react';
import { StyleSheet, View } from 'react-native';
import { RotateCcw } from 'lucide-react-native';
import { AppButton } from '@/shared/components/AppButton/AppButton';
import { colors, spacing } from '@/theme';
import { styles } from './ReorderButton.styles';

export interface ReorderButtonProps {
  onReorder: () => void;
  loading?: boolean;
}

export const ReorderButton: React.FC<ReorderButtonProps> = React.memo(
  ({ onReorder, loading = false }) => {
    return (
      <View style={styles.container}>
        <AppButton
          leftIcon={<RotateCcw color={colors.surface} size={18} />}
          loading={loading}
          size="lg"
          title="BUY AGAIN (REORDER)"
          variant="primary"
          onPress={onReorder}
        />
      </View>
    );
  }
);

ReorderButton.displayName = 'ReorderButton';
