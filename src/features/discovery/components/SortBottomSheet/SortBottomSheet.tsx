import React from 'react';
import { Modal, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Check, X } from 'lucide-react-native';
import { ProductSort } from '../../types';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './SortBottomSheet.styles';

export interface SortBottomSheetProps {
  visible: boolean;
  currentSort: ProductSort;
  onClose: () => void;
  onSelectSort: (sort: ProductSort) => void;
}

const SORT_OPTIONS: { id: ProductSort; label: string }[] = [
  { id: 'recommended', label: 'Recommended / Featured' },
  { id: 'newest', label: 'Newest Arrivals First' },
  { id: 'price_asc', label: 'Price: Low to High' },
  { id: 'price_desc', label: 'Price: High to Low' },
  { id: 'rating', label: 'Highest Customer Rating' },
  { id: 'discount', label: 'Biggest Discount' },
];

export const SortBottomSheet: React.FC<SortBottomSheetProps> = React.memo(
  ({ visible, currentSort, onClose, onSelectSort }) => {
    const handleSelect = (id: ProductSort) => {
      onSelectSort(id);
      onClose();
    };

    return (
      <Modal
        animationType="slide"
        transparent
        visible={visible}
        onRequestClose={onClose}
      >
        <View style={styles.overlay}>
          <TouchableOpacity activeOpacity={1} style={styles.backdrop} onPress={onClose} />

          <View style={styles.content}>
            <View style={styles.header}>
              <AppText variant="h3" weight="800">
                Sort Collection By
              </AppText>
              <TouchableOpacity activeOpacity={0.8} onPress={onClose}>
                <X color={colors.primary} size={20} />
              </TouchableOpacity>
            </View>

            <View style={styles.list}>
              {SORT_OPTIONS.map((option) => {
                const isSelected = currentSort === option.id;
                return (
                  <TouchableOpacity
                    key={option.id}
                    activeOpacity={0.8}
                    style={styles.optionRow}
                    onPress={() => handleSelect(option.id)}
                  >
                    <AppText
                      color={isSelected ? colors.primary : colors.textPrimary}
                      variant="bodySmall"
                      weight={isSelected ? '800' : '500'}
                    >
                      {option.label}
                    </AppText>
                    {isSelected && <Check color={colors.primary} size={18} />}
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </View>
      </Modal>
    );
  }
);

SortBottomSheet.displayName = 'SortBottomSheet';
