import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { TrendingUp } from 'lucide-react-native';
import { MOCK_TRENDING_SEARCHES } from '../../data/mockDiscoveryData';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './TrendingSearches.styles';

export interface TrendingSearchesProps {
  onSelectQuery: (query: string) => void;
}

export const TrendingSearches: React.FC<TrendingSearchesProps> = React.memo(
  ({ onSelectQuery }) => {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TrendingUp color={colors.accent} size={16} />
          <AppText style={styles.title} variant="subtitle" weight="700">
            TRENDING SEARCHES
          </AppText>
        </View>

        <View style={styles.wrapContainer}>
          {MOCK_TRENDING_SEARCHES.map((query) => (
            <TouchableOpacity
              key={query}
              activeOpacity={0.8}
              style={styles.chip}
              onPress={() => onSelectQuery(query)}
            >
              <AppText color={colors.textPrimary} variant="caption" weight="600">
                {query}
              </AppText>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    );
  }
);

TrendingSearches.displayName = 'TrendingSearches';
