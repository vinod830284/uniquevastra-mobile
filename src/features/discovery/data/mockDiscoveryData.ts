import { SearchHistoryItem } from '../types';

export const MOCK_TRENDING_SEARCHES = [
  'Oversized Tees',
  'French Terry',
  'Anime Collection',
  'Tactical Cargos',
  'Dark Matter Hoodie',
  'Cyberpunk Tee',
  'Kuroki Denim',
];

export const INITIAL_SEARCH_HISTORY: SearchHistoryItem[] = [
  { id: 'h_1', query: 'oversized t-shirt', timestamp: Date.now() - 10000 },
  { id: 'h_2', query: 'black hoodie', timestamp: Date.now() - 20000 },
  { id: 'h_3', query: 'cargo pants', timestamp: Date.now() - 30000 },
];
