import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { History, X } from 'lucide-react-native';
import { SearchHistoryItem } from '../../types';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, spacing } from '@/theme';
import { styles } from './RecentSearchItem.styles';

export interface RecentSearchItemProps {
  item: SearchHistoryItem;
  onPress: (query: string) => void;
  onRemove: (id: string) => void;
}

export const RecentSearchItem: React.FC<RecentSearchItemProps> = React.memo(
  ({ item, onPress, onRemove }) => {
    return (
      <View style={styles.row}>
        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.mainClickable}
          onPress={() => onPress(item.query)}
        >
          <History color={colors.gray400} size={16} style={styles.icon} />
          <AppText numberOfLines={1} style={styles.queryText} variant="bodySmall">
            {item.query}
          </AppText>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.8}
          accessibilityLabel={`Remove search ${item.query}`}
          accessibilityRole="button"
          style={styles.removeBtn}
          onPress={() => onRemove(item.id)}
        >
          <X color={colors.gray400} size={16} />
        </TouchableOpacity>
      </View>
    );
  }
);

RecentSearchItem.displayName = 'RecentSearchItem';
