import React from 'react';
import {
  Modal,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { Check, X } from 'lucide-react-native';
import { SortOption } from '../../types';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, shadows, spacing } from '@/theme';
import { styles } from './SortModal.styles';

export interface SortModalProps {
  visible: boolean;
  selectedSort: SortOption;
  onSelectSort: (sort: SortOption) => void;
  onClose: () => void;
}

const SORT_OPTIONS: { label: string; value: SortOption }[] = [
  { label: 'Recommended', value: 'recommended' },
  { label: 'Newest Arrivals', value: 'newest' },
  { label: 'Price: Low to High', value: 'price_low_high' },
  { label: 'Price: High to Low', value: 'price_high_low' },
  { label: 'Customer Rating', value: 'rating' },
  { label: 'Popularity', value: 'popularity' },
];

export const SortModal: React.FC<SortModalProps> = ({
  visible,
  selectedSort,
  onSelectSort,
  onClose,
}) => {
  return (
    <Modal
      transparent
      animationType="fade"
      visible={visible}
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.backdrop}>
          <TouchableWithoutFeedback>
            <View style={styles.sheetContainer}>
              <View style={styles.header}>
                <AppText variant="title" weight="700">
                  Sort Catalog
                </AppText>
                <TouchableOpacity onPress={onClose}>
                  <X color={colors.textPrimary} size={20} />
                </TouchableOpacity>
              </View>

              {SORT_OPTIONS.map((item) => {
                const isSelected = selectedSort === item.value;
                return (
                  <TouchableOpacity
                    key={item.value}
                    activeOpacity={0.7}
                    style={[
                      styles.optionRow,
                      isSelected ? styles.selectedRow : null,
                    ]}
                    onPress={() => {
                      onSelectSort(item.value);
                      onClose();
                    }}
                  >
                    <AppText
                      color={isSelected ? colors.primary : colors.textSecondary}
                      variant="body"
                      weight={isSelected ? '700' : '400'}
                    >
                      {item.label}
                    </AppText>
                    {isSelected && <Check color={colors.primary} size={18} />}
                  </TouchableOpacity>
                );
              })}
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};
