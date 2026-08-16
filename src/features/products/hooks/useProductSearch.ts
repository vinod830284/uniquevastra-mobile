import { useCallback, useEffect, useState } from 'react';
import { productRepository } from '../services/productRepository';
import { Product } from '@/shared/types/models';

export const POPULAR_SEARCHES = [
  'Oversized T-Shirts',
  'Streetwear Cargo',
  'Anime Rage',
  'Gaming Tees',
  'Japanese Selvedge',
  'Heavyweight Hoodie',
];

export const useProductSearch = (initialQuery: string = '') => {
  const [query, setQuery] = useState<string>(initialQuery);
  const [debouncedQuery, setDebouncedQuery] = useState<string>(initialQuery);
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([
    'anime',
    'oversized',
    'gaming',
  ]);

  // Debounce search query input (300ms)
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(query);
    }, 300);
    return () => clearTimeout(handler);
  }, [query]);

  // Perform search on debounced query change
  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setResults([]);
      setLoading(false);
      return;
    }

    let isMounted = true;
    setLoading(true);

    productRepository.searchProducts(debouncedQuery).then((data) => {
      if (isMounted) {
        setResults(data);
        setLoading(false);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [debouncedQuery]);

  const addRecentSearch = useCallback((searchTerm: string) => {
    const trimmed = searchTerm.trim();
    if (!trimmed) return;
    setRecentSearches((prev) => {
      const filtered = prev.filter(
        (item) => item.toLowerCase() !== trimmed.toLowerCase()
      );
      return [trimmed, ...filtered].slice(0, 8); // Keep top 8
    });
  }, []);

  const clearRecentSearches = useCallback(() => {
    setRecentSearches([]);
  }, []);

  return {
    query,
    setQuery,
    debouncedQuery,
    results,
    loading,
    recentSearches,
    popularSearches: POPULAR_SEARCHES,
    addRecentSearch,
    clearRecentSearches,
  };
};
