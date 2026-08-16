import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Search } from 'lucide-react-native';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './HomeSearchEntry.styles';

export interface HomeSearchEntryProps {
  onPress: () => void;
  placeholder?: string;
}

export const HomeSearchEntry: React.FC<HomeSearchEntryProps> = React.memo(
  ({ onPress, placeholder = 'Search oversized tees, hoodies, cargos...' }) => {
    return (
      <View style={styles.container}>
        <TouchableOpacity
          activeOpacity={0.9}
          accessibilityLabel="Search products"
          accessibilityRole="search"
          style={styles.searchBox}
          onPress={onPress}
        >
          <Search color={colors.gray400} size={18} />
          <AppText color={colors.gray400} style={styles.placeholder} variant="bodySmall">
            {placeholder}
          </AppText>
        </TouchableOpacity>
      </View>
    );
  }
);

HomeSearchEntry.displayName = 'HomeSearchEntry';
