import { useSearchStore } from '../store/searchStore';

export const useSearchHistory = () => {
  const history = useSearchStore((state) => state.history);
  const hydrated = useSearchStore((state) => state.hydrated);
  const addQuery = useSearchStore((state) => state.addQuery);
  const removeQuery = useSearchStore((state) => state.removeQuery);
  const clearHistory = useSearchStore((state) => state.clearHistory);

  return {
    history,
    hydrated,
    addQuery,
    removeQuery,
    clearHistory,
  };
};
