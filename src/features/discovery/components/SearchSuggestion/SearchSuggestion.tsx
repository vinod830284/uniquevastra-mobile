import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { ArrowUpLeft, Search, Tag } from 'lucide-react-native';
import { SearchSuggestionItem } from '../../types';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, spacing } from '@/theme';
import { styles } from './SearchSuggestion.styles';

export interface SearchSuggestionProps {
  item: SearchSuggestionItem;
  onPress: (text: string) => void;
}

export const SearchSuggestion: React.FC<SearchSuggestionProps> = React.memo(
  ({ item, onPress }) => {
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        style={styles.row}
        onPress={() => onPress(item.text)}
      >
        <View style={styles.iconCol}>
          {item.type === 'category' ? (
            <Tag color={colors.accent} size={16} />
          ) : (
            <Search color={colors.gray400} size={16} />
          )}
        </View>

        <AppText numberOfLines={1} style={styles.text} variant="bodySmall" weight="600">
          {item.text}
        </AppText>

        <ArrowUpLeft color={colors.gray400} size={16} />
      </TouchableOpacity>
    );
  }
);

SearchSuggestion.displayName = 'SearchSuggestion';
