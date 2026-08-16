import React, { useState } from 'react';
import { Modal, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Check, X } from 'lucide-react-native';
import { ProductFilters } from '../../types';
import { AppButton } from '@/shared/components/AppButton/AppButton';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './FilterBottomSheet.styles';

export interface FilterBottomSheetProps {
  visible: boolean;
  currentFilters: ProductFilters;
  onClose: () => void;
  onApply: (filters: ProductFilters) => void;
  onReset: () => void;
}

const CATEGORY_OPTIONS = ['T-Shirts', 'Hoodies', 'Oversized', 'Accessories'];
const SIZE_OPTIONS = ['S', 'M', 'L', 'XL', 'XXL'];
const COLOR_OPTIONS = ['Black', 'White', 'Grey', 'Red'];

export const FilterBottomSheet: React.FC<FilterBottomSheetProps> = React.memo(
  ({ visible, currentFilters, onClose, onApply, onReset }) => {
    const [selectedCategories, setSelectedCategories] = useState<string[]>(
      currentFilters.categories || []
    );
    const [selectedSizes, setSelectedSizes] = useState<string[]>(
      currentFilters.sizes || []
    );
    const [selectedColors, setSelectedColors] = useState<string[]>(
      currentFilters.colors || []
    );
    const [inStockOnly, setInStockOnly] = useState<boolean>(
      currentFilters.inStock || false
    );

    const toggleCategory = (cat: string) => {
      setSelectedCategories((prev) =>
        prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
      );
    };

    const toggleSize = (size: string) => {
      setSelectedSizes((prev) =>
        prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
      );
    };

    const toggleColor = (color: string) => {
      setSelectedColors((prev) =>
        prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]
      );
    };

    const handleApply = () => {
      onApply({
        categories: selectedCategories.length > 0 ? selectedCategories : undefined,
        sizes: selectedSizes.length > 0 ? selectedSizes : undefined,
        colors: selectedColors.length > 0 ? selectedColors : undefined,
        inStock: inStockOnly || undefined,
      });
      onClose();
    };

    const handleClear = () => {
      setSelectedCategories([]);
      setSelectedSizes([]);
      setSelectedColors([]);
      setInStockOnly(false);
      onReset();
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
            {/* Header */}
            <View style={styles.header}>
              <AppText variant="h3" weight="800">
                Filter Products
              </AppText>
              <TouchableOpacity activeOpacity={0.8} onPress={onClose}>
                <X color={colors.primary} size={20} />
              </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollBody}>
              {/* Category Section */}
              <View style={styles.section}>
                <AppText style={styles.sectionTitle} variant="subtitle" weight="700">
                  CATEGORY
                </AppText>
                <View style={styles.wrapRow}>
                  {CATEGORY_OPTIONS.map((cat) => {
                    const isSelected = selectedCategories.includes(cat);
                    return (
                      <TouchableOpacity
                        key={cat}
                        activeOpacity={0.8}
                        style={[
                          styles.chip,
                          isSelected ? styles.chipSelected : null,
                        ]}
                        onPress={() => toggleCategory(cat)}
                      >
                        <AppText
                          color={isSelected ? colors.surface : colors.textPrimary}
                          variant="caption"
                          weight={isSelected ? '700' : '500'}
                        >
                          {cat}
                        </AppText>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>

              {/* Size Section */}
              <View style={styles.section}>
                <AppText style={styles.sectionTitle} variant="subtitle" weight="700">
                  AVAILABLE SIZE
                </AppText>
                <View style={styles.wrapRow}>
                  {SIZE_OPTIONS.map((size) => {
                    const isSelected = selectedSizes.includes(size);
                    return (
                      <TouchableOpacity
                        key={size}
                        activeOpacity={0.8}
                        style={[
                          styles.chip,
                          isSelected ? styles.chipSelected : null,
                        ]}
                        onPress={() => toggleSize(size)}
                      >
                        <AppText
                          color={isSelected ? colors.surface : colors.textPrimary}
                          variant="caption"
                          weight={isSelected ? '700' : '500'}
                        >
                          {size}
                        </AppText>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>

              {/* Color Section */}
              <View style={styles.section}>
                <AppText style={styles.sectionTitle} variant="subtitle" weight="700">
                  COLOR PALETTE
                </AppText>
                <View style={styles.wrapRow}>
                  {COLOR_OPTIONS.map((col) => {
                    const isSelected = selectedColors.includes(col);
                    return (
                      <TouchableOpacity
                        key={col}
                        activeOpacity={0.8}
                        style={[
                          styles.chip,
                          isSelected ? styles.chipSelected : null,
                        ]}
                        onPress={() => toggleColor(col)}
                      >
                        <AppText
                          color={isSelected ? colors.surface : colors.textPrimary}
                          variant="caption"
                          weight={isSelected ? '700' : '500'}
                        >
                          {col}
                        </AppText>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>

              {/* Stock Toggle */}
              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.stockRow}
                onPress={() => setInStockOnly(!inStockOnly)}
              >
                <View style={[styles.checkbox, inStockOnly ? styles.checkboxChecked : null]}>
                  {inStockOnly && <Check color={colors.surface} size={12} />}
                </View>
                <AppText variant="bodySmall" weight="600">
                  Show In-Stock Items Only
                </AppText>
              </TouchableOpacity>
            </ScrollView>

            {/* Bottom Actions */}
            <View style={styles.footer}>
              <AppButton
                size="lg"
                style={styles.clearBtn}
                title="CLEAR ALL"
                variant="outline"
                onPress={handleClear}
              />
              <AppButton
                size="lg"
                style={styles.applyBtn}
                title="APPLY FILTERS"
                variant="primary"
                onPress={handleApply}
              />
            </View>
          </View>
        </View>
      </Modal>
    );
  }
);

FilterBottomSheet.displayName = 'FilterBottomSheet';
