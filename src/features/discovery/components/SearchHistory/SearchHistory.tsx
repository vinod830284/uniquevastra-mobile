import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { RecentSearchItem } from '../RecentSearchItem';
import { SearchHistoryItem } from '../../types';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, spacing } from '@/theme';
import { styles } from './SearchHistory.styles';

export interface SearchHistoryProps {
  history: SearchHistoryItem[];
  onSelectQuery: (query: string) => void;
  onRemoveItem: (id: string) => void;
  onClearAll: () => void;
}

export const SearchHistory: React.FC<SearchHistoryProps> = React.memo(
  ({ history, onSelectQuery, onRemoveItem, onClearAll }) => {
    if (history.length === 0) return null;

    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <AppText style={styles.title} variant="subtitle" weight="700">
            RECENT SEARCHES
          </AppText>
          <TouchableOpacity activeOpacity={0.8} onPress={onClearAll}>
            <AppText color={colors.accent} variant="caption" weight="700">
              Clear All
            </AppText>
          </TouchableOpacity>
        </View>

        {history.map((item) => (
          <RecentSearchItem
            key={item.id}
            item={item}
            onPress={onSelectQuery}
            onRemove={onRemoveItem}
          />
        ))}
      </View>
    );
  }
);

SearchHistory.displayName = 'SearchHistory';
