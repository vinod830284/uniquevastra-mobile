import { useCallback, useEffect, useMemo, useState } from 'react';
import { reviewRepository } from '../services/reviewRepository';
import { useReviewStore } from '../store/reviewStore';
import {
  RatingDistributionData,
  Review,
  ReviewFilterRating,
  ReviewSortOption,
} from '../types';
import {
  calculateRatingDistribution,
  filterAndSortReviews,
} from '../utils/reviewUtils';

export const useReviews = (productId: string) => {
  const [allReviews, setAllReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [sortOption, setSortOption] = useState<ReviewSortOption>('relevant');
  const [filterRating, setFilterRating] = useState<ReviewFilterRating>(0);

  const userReviews = useReviewStore((state) => state.userReviews);
  const helpfulReviewIds = useReviewStore((state) => state.helpfulReviewIds);
  const toggleHelpfulInStore = useReviewStore((state) => state.toggleHelpful);

  const fetchReviews = useCallback(async () => {
    try {
      setError(null);
      const data = await reviewRepository.getReviewsByProductId(productId);
      setAllReviews(data);
    } catch (err: any) {
      setError(err?.message || 'Failed to load reviews.');
    } finally {
      setLoading(false);
    }
  }, [productId]);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews, userReviews, helpfulReviewIds]);

  const ratingDistribution: RatingDistributionData = useMemo(() => {
    return calculateRatingDistribution(allReviews);
  }, [allReviews]);

  const filteredAndSortedReviews: Review[] = useMemo(() => {
    return filterAndSortReviews(allReviews, filterRating, sortOption);
  }, [allReviews, filterRating, sortOption]);

  const handleToggleHelpful = useCallback(
    (reviewId: string) => {
      toggleHelpfulInStore(reviewId);
    },
    [toggleHelpfulInStore]
  );

  return {
    allReviews,
    reviews: filteredAndSortedReviews,
    ratingDistribution,
    loading,
    error,
    sortOption,
    setSortOption,
    filterRating,
    setFilterRating,
    toggleHelpful: handleToggleHelpful,
    refresh: fetchReviews,
  };
};
