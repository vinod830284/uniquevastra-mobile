import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Check } from 'lucide-react-native';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './ColorSelector.styles';

export interface ColorOption {
  name: string;
  hex: string;
  available?: boolean;
}

export interface ColorSelectorProps {
  colorsList: ColorOption[];
  selectedColor: ColorOption | null;
  onSelectColor: (color: ColorOption) => void;
}

export const ColorSelector: React.FC<ColorSelectorProps> = React.memo(
  ({ colorsList, selectedColor, onSelectColor }) => {
    return (
      <View style={styles.container}>
        <AppText style={styles.headerTitle} variant="bodySmall" weight="700">
          COLOR:{' '}
          <AppText color={colors.textSecondary} variant="bodySmall" weight="500">
            {selectedColor?.name || 'Select Color'}
          </AppText>
        </AppText>

        <View style={styles.colorsRow}>
          {colorsList.map((col) => {
            const isSelected = selectedColor?.name === col.name;
            const isAvailable = col.available !== false;

            return (
              <TouchableOpacity
                key={col.name}
                activeOpacity={0.8}
                accessibilityLabel={`Color ${col.name}`}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: isSelected, disabled: !isAvailable }}
                disabled={!isAvailable}
                style={[
                  styles.colorCircle,
                  { backgroundColor: col.hex },
                  isSelected ? styles.colorCircleSelected : null,
                  !isAvailable ? styles.colorCircleDisabled : null,
                ]}
                onPress={() => onSelectColor(col)}
              >
                {isSelected && (
                  <Check
                    color={col.hex === '#FFFFFF' ? '#000000' : '#FFFFFF'}
                    size={14}
                  />
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    );
  }
);

ColorSelector.displayName = 'ColorSelector';
