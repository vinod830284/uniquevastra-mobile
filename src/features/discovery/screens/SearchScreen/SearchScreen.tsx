import React, { useCallback, useState } from 'react';
import { FlatList, ScrollView } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { styles } from './SearchScreen.styles';
import { SearchBar } from '../../components/SearchBar';
import { SearchHistory } from '../../components/SearchHistory';
import { SearchSuggestion } from '../../components/SearchSuggestion';
import { TrendingSearches } from '../../components/TrendingSearches';
import { useSearchHistory } from '../../hooks/useSearchHistory';
import { generateSearchSuggestions } from '../../utils/searchUtils';
import { ScreenNames } from '@/app/navigation/screenNames';
import { MainStackParamList } from '@/app/navigation/types';
import { MOCK_PRODUCTS_CATALOG } from '@/features/products/data/mockProducts';
import { AppScreen } from '@/shared/components/AppScreen/AppScreen';

type RouteProps = RouteProp<MainStackParamList, 'SearchScreen'>;
type NavigationProp = NativeStackNavigationProp<MainStackParamList>;

export const SearchScreen: React.FC = () => {
  const route = useRoute<RouteProps>();
  const navigation = useNavigation<NavigationProp>();

  const [query, setQuery] = useState<string>(route.params?.initialQuery || '');
  const { history, addQuery, removeQuery, clearHistory } = useSearchHistory();

  const suggestions = generateSearchSuggestions(MOCK_PRODUCTS_CATALOG, query);

  const handleSearchSubmit = useCallback(
    (submitQuery?: string) => {
      let q = (submitQuery !== undefined ? submitQuery : query).trim();
      if (q.startsWith('Search for "') && q.endsWith('"')) {
        q = q.replace(/^Search for "/, '').replace(/"$/, '').trim();
      }
      if (!q) return;

      addQuery(q);
      navigation.navigate(ScreenNames.SEARCH_RESULTS, { query: q });
    },
    [query, addQuery, navigation]
  );

  return (
    <AppScreen edges={['top', 'left', 'right']}>
      <SearchBar
        autoFocus
        showBack
        value={query}
        onChangeText={setQuery}
        onBackPress={() => navigation.goBack()}
        onClear={() => setQuery('')}
        onSubmit={() => handleSearchSubmit()}
      />

      {query.trim().length > 0 ? (
        <FlatList
          contentContainerStyle={styles.suggestionList}
          data={suggestions}
          keyExtractor={(item) => item.id}
          keyboardShouldPersistTaps="handled"
          renderItem={({ item }) => (
            <SearchSuggestion
              item={item}
              onPress={(text) => handleSearchSubmit(text)}
            />
          )}
        />
      ) : (
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <SearchHistory
            history={history}
            onClearAll={clearHistory}
            onRemoveItem={removeQuery}
            onSelectQuery={(q) => handleSearchSubmit(q)}
          />

          <TrendingSearches onSelectQuery={(q) => handleSearchSubmit(q)} />
        </ScrollView>
      )}
    </AppScreen>
  );
};
