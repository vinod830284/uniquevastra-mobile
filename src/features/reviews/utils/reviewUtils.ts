import {
  RatingDistributionData,
  Review,
  ReviewFilterRating,
  ReviewSortOption,
} from '../types';

export const calculateRatingDistribution = (
  reviews: Review[]
): RatingDistributionData => {
  const total = reviews.length;
  const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };

  if (total === 0) {
    return {
      average: 0,
      total: 0,
      counts,
      percentages: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
    };
  }

  let sum = 0;
  reviews.forEach((r) => {
    const star = Math.min(5, Math.max(1, Math.round(r.rating))) as 1 | 2 | 3 | 4 | 5;
    counts[star] = (counts[star] || 0) + 1;
    sum += r.rating;
  });

  const average = Number((sum / total).toFixed(1));

  const percentages = {
    5: Math.round((counts[5] / total) * 100),
    4: Math.round((counts[4] / total) * 100),
    3: Math.round((counts[3] / total) * 100),
    2: Math.round((counts[2] / total) * 100),
    1: Math.round((counts[1] / total) * 100),
  };

  return {
    average,
    total,
    counts,
    percentages,
  };
};

export const filterAndSortReviews = (
  reviews: Review[],
  filterRating: ReviewFilterRating,
  sortOption: ReviewSortOption
): Review[] => {
  let list = [...reviews];

  // Filter
  if (filterRating > 0) {
    list = list.filter((r) => Math.round(r.rating) === filterRating);
  }

  // Sort
  switch (sortOption) {
    case 'newest':
      return list.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );

    case 'rating_desc':
      return list.sort((a, b) => b.rating - a.rating);

    case 'rating_asc':
      return list.sort((a, b) => a.rating - b.rating);

    case 'helpful':
      return list.sort((a, b) => b.helpfulCount - a.helpfulCount);

    case 'relevant':
    default:
      return list.sort((a, b) => {
        // Prioritize verified purchases & helpful count & images
        const scoreA =
          (a.isVerifiedPurchase ? 5 : 0) +
          a.helpfulCount * 2 +
          (a.images?.length ? 3 : 0);
        const scoreB =
          (b.isVerifiedPurchase ? 5 : 0) +
          b.helpfulCount * 2 +
          (b.images?.length ? 3 : 0);
        return scoreB - scoreA;
      });
  }
};

export const validateReviewInput = (
  rating: number,
  title: string | undefined,
  comment: string
): { isValid: boolean; error?: string } => {
  if (!rating || rating < 1 || rating > 5) {
    return { isValid: false, error: 'Please select a star rating (1–5 stars).' };
  }

  const trimmedComment = comment.trim();
  if (trimmedComment.length < 10) {
    return {
      isValid: false,
      error: 'Please write a review comment with at least 10 characters.',
    };
  }

  if (trimmedComment.length > 1000) {
    return {
      isValid: false,
      error: 'Review comment cannot exceed 1,000 characters.',
    };
  }

  if (title && title.trim().length > 100) {
    return {
      isValid: false,
      error: 'Review headline cannot exceed 100 characters.',
    };
  }

  return { isValid: true };
};
