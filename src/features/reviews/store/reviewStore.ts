import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { Review } from '../types';
import { STORAGE_KEYS } from '@/services/storage/storageKeys';

interface ReviewState {
  userReviews: Review[];
  helpfulReviewIds: string[];
  addReview: (review: Omit<Review, 'id' | 'createdAt' | 'helpfulCount'>) => Review;
  updateReview: (id: string, updates: Partial<Pick<Review, 'rating' | 'title' | 'comment' | 'images'>>) => void;
  deleteReview: (id: string) => void;
  toggleHelpful: (reviewId: string) => void;
  isHelpful: (reviewId: string) => boolean;
}

export const useReviewStore = create<ReviewState>()(
  persist(
    (set, get) => ({
      userReviews: [],
      helpfulReviewIds: [],

      addReview: (reviewData) => {
        const newReview: Review = {
          ...reviewData,
          id: `user_rev_${Date.now()}`,
          createdAt: new Date().toISOString(),
          helpfulCount: 0,
          isVerifiedPurchase: true,
        };

        set((state) => ({
          userReviews: [newReview, ...state.userReviews],
        }));

        return newReview;
      },

      updateReview: (id, updates) => {
        set((state) => ({
          userReviews: state.userReviews.map((r) =>
            r.id === id
              ? {
                  ...r,
                  ...updates,
                  updatedAt: new Date().toISOString(),
                }
              : r
          ),
        }));
      },

      deleteReview: (id) => {
        set((state) => ({
          userReviews: state.userReviews.filter((r) => r.id !== id),
        }));
      },

      toggleHelpful: (reviewId) => {
        set((state) => {
          const isCurrentlyHelpful = state.helpfulReviewIds.includes(reviewId);
          const newHelpfulIds = isCurrentlyHelpful
            ? state.helpfulReviewIds.filter((id) => id !== reviewId)
            : [...state.helpfulReviewIds, reviewId];

          return {
            helpfulReviewIds: newHelpfulIds,
          };
        });
      },

      isHelpful: (reviewId) => {
        return get().helpfulReviewIds.includes(reviewId);
      },
    }),
    {
      name: STORAGE_KEYS.REVIEWS,
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
