import React from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { ArrowLeft, Search, X } from 'lucide-react-native';
import { colors, radius, spacing, typography } from '@/theme';
import { styles } from './SearchBar.styles';

export interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  onSubmit?: () => void;
  onClear?: () => void;
  onBackPress?: () => void;
  placeholder?: string;
  autoFocus?: boolean;
  showBack?: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = React.memo(
  ({
    value,
    onChangeText,
    onSubmit,
    onClear,
    onBackPress,
    placeholder = 'Search oversized tees, hoodies...',
    autoFocus = false,
    showBack = false,
  }) => {
    return (
      <View style={styles.container}>
        {showBack && (
          <TouchableOpacity
            activeOpacity={0.8}
            accessibilityLabel="Go back"
            accessibilityRole="button"
            style={styles.backBtn}
            onPress={onBackPress}
          >
            <ArrowLeft color={colors.primary} size={20} />
          </TouchableOpacity>
        )}

        <View style={styles.inputWrapper}>
          <Search color={colors.gray400} size={18} style={styles.searchIcon} />

          <TextInput
            autoCapitalize="none"
            autoCorrect={false}
            autoFocus={autoFocus}
            placeholder={placeholder}
            placeholderTextColor={colors.gray400}
            returnKeyType="search"
            style={styles.input}
            value={value}
            onChangeText={onChangeText}
            onSubmitEditing={onSubmit}
          />

          {value.length > 0 && (
            <TouchableOpacity
              activeOpacity={0.8}
              accessibilityLabel="Clear text"
              accessibilityRole="button"
              style={styles.clearBtn}
              onPress={onClear}
            >
              <X color={colors.gray400} size={16} />
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  }
);

SearchBar.displayName = 'SearchBar';
