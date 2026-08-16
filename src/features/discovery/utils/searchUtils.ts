import { SearchSuggestionItem } from '../types';
import { Product } from '@/shared/types/models';

export const normalizeQuery = (query: string): string => {
  return query.toLowerCase().trim().replace(/\s+/g, ' ');
};

export const searchProducts = (
  products: Product[],
  rawQuery: string
): Product[] => {
  const query = normalizeQuery(rawQuery);
  if (!query) return products;

  const terms = query.split(' ');

  return products.filter((product) => {
    const nameStr = product.name.toLowerCase();
    const descStr = product.description.toLowerCase();
    const catStr = product.category.toLowerCase();
    const taglineStr = (product.tagline || '').toLowerCase();
    const fitStr = (product.fit || '').toLowerCase();
    const colorStr = (product.colors || [])
      .map((c) => c.name.toLowerCase())
      .join(' ');

    const combined = `${nameStr} ${descStr} ${catStr} ${taglineStr} ${fitStr} ${colorStr}`;

    return terms.every((term) => combined.includes(term));
  });
};

export const generateSearchSuggestions = (
  products: Product[],
  rawQuery: string,
  limit: number = 8
): SearchSuggestionItem[] => {
  const cleanQuery = rawQuery.trim();
  if (!cleanQuery) return [];

  const query = normalizeQuery(cleanQuery);
  const suggestions: SearchSuggestionItem[] = [];
  const seenTexts = new Set<string>();

  // 1. Direct Search Action Suggestion
  const searchForText = `Search for "${cleanQuery}"`;
  suggestions.push({
    id: `s_direct_${query}`,
    text: searchForText,
    type: 'keyword',
  });
  seenTexts.add(cleanQuery.toLowerCase());
  seenTexts.add(searchForText.toLowerCase());

  // 2. Direct Product Name Matches
  products.forEach((p) => {
    if (p.name.toLowerCase().includes(query) && !seenTexts.has(p.name.toLowerCase())) {
      seenTexts.add(p.name.toLowerCase());
      suggestions.push({
        id: `s_prod_${p.id}`,
        text: p.name,
        category: p.category,
        type: 'product',
      });
    }
  });

  // 3. Category Matches
  const categories = Array.from(new Set(products.map((p) => p.category)));
  categories.forEach((cat) => {
    if (cat.toLowerCase().includes(query) && !seenTexts.has(cat.toLowerCase())) {
      seenTexts.add(cat.toLowerCase());
      suggestions.push({
        id: `s_cat_${cat}`,
        text: `${cat} Collection`,
        type: 'category',
      });
    }
  });

  // 4. Tagline & Description Matches
  products.forEach((p) => {
    const tagline = (p.tagline || '').toLowerCase();
    const desc = (p.description || '').toLowerCase();
    if ((tagline.includes(query) || desc.includes(query)) && !seenTexts.has(p.name.toLowerCase())) {
      seenTexts.add(p.name.toLowerCase());
      suggestions.push({
        id: `s_tag_${p.id}`,
        text: p.name,
        category: p.category,
        type: 'product',
      });
    }
  });

  // 5. Fallback Popular Terms if few results match
  if (suggestions.length < 3) {
    const popularTerms = ['Oversized Tees', 'Hoodies', 'Anime Graphic', 'Cyberpunk', 'Streetwear Cargo', 'Minimal Tees'];
    popularTerms.forEach((term, index) => {
      if (!seenTexts.has(term.toLowerCase())) {
        seenTexts.add(term.toLowerCase());
        suggestions.push({
          id: `s_pop_${index}`,
          text: term,
          type: 'category',
        });
      }
    });
  }

  return suggestions.slice(0, limit);
};
