import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { SizeGuideModal } from '../SizeGuideModal';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './SizeSelector.styles';

export interface SizeSelectorProps {
  sizes: string[];
  availableSizes?: string[];
  selectedSize: string | null;
  onSelectSize: (size: string) => void;
  sizeChart?: { size: string; chest: string; length: string; shoulder: string }[];
  error?: string | null;
}

export const SizeSelector: React.FC<SizeSelectorProps> = React.memo(
  ({
    sizes,
    availableSizes,
    selectedSize,
    onSelectSize,
    sizeChart,
    error,
  }) => {
    const [sizeGuideVisible, setSizeGuideVisible] = useState<boolean>(false);

    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <AppText variant="bodySmall" weight="700">
            SELECT SIZE
          </AppText>
          <TouchableOpacity onPress={() => setSizeGuideVisible(true)}>
            <AppText color={colors.accent} style={styles.sizeGuideLink} variant="caption" weight="600">
              Size Guide
            </AppText>
          </TouchableOpacity>
        </View>

        <View style={styles.sizesRow}>
          {sizes.map((sz) => {
            const isSelected = selectedSize === sz;
            const isAvailable = availableSizes ? availableSizes.includes(sz) : true;

            return (
              <TouchableOpacity
                key={sz}
                activeOpacity={0.8}
                accessibilityLabel={`Select size ${sz}`}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: isSelected, disabled: !isAvailable }}
                disabled={!isAvailable}
                style={[
                  styles.sizeChip,
                  isSelected ? styles.sizeChipSelected : styles.sizeChipUnselected,
                  !isAvailable ? styles.sizeChipDisabled : null,
                ]}
                onPress={() => onSelectSize(sz)}
              >
                <AppText
                  color={
                    !isAvailable
                      ? colors.disabledText
                      : isSelected
                      ? colors.surface
                      : colors.textPrimary
                  }
                  variant="bodySmall"
                  weight={isSelected ? '700' : '600'}
                >
                  {sz}
                </AppText>
              </TouchableOpacity>
            );
          })}
        </View>

        {error && (
          <AppText color={colors.error} style={styles.errorText} variant="caption">
            {error}
          </AppText>
        )}

        {/* Size Guide Modal */}
        <SizeGuideModal
          sizeChart={sizeChart}
          visible={sizeGuideVisible}
          onClose={() => setSizeGuideVisible(false)}
        />
      </View>
    );
  }
);

SizeSelector.displayName = 'SizeSelector';
