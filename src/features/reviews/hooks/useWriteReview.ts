import { useCallback, useState } from 'react';
import { useReviewStore } from '../store/reviewStore';
import { Review, WriteReviewForm } from '../types';
import { validateReviewInput } from '../utils/reviewUtils';
import { useProfileStore } from '@/features/profile/store/profileStore';

export const useWriteReview = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const addReview = useReviewStore((state) => state.addReview);
  const updateReview = useReviewStore((state) => state.updateReview);
  const deleteReview = useReviewStore((state) => state.deleteReview);
  const currentUser = useProfileStore((state) => state.user);

  const submitNewReview = useCallback(
    (productId: string, form: WriteReviewForm): Review | null => {
      setError(null);

      const validation = validateReviewInput(
        form.rating,
        form.title,
        form.comment
      );
      if (!validation.isValid) {
        setError(validation.error || 'Invalid review data.');
        return null;
      }

      setLoading(true);
      try {
        const fullName = currentUser
          ? `${currentUser.firstName} ${currentUser.lastName}`.trim()
          : 'UniqueVastra Member';

        const created = addReview({
          productId,
          userId: currentUser?.id || 'usr_current',
          userName: fullName,
          userAvatar: currentUser?.avatar,
          rating: form.rating,
          title: form.title?.trim() || undefined,
          comment: form.comment.trim(),
          images: form.images?.length ? form.images : undefined,
          isVerifiedPurchase: true,
        });

        return created;
      } catch (err: any) {
        setError(err?.message || 'Failed to submit review.');
        return null;
      } finally {
        setLoading(false);
      }
    },
    [addReview, currentUser]
  );

  const editExistingReview = useCallback(
    (reviewId: string, form: WriteReviewForm): boolean => {
      setError(null);

      const validation = validateReviewInput(
        form.rating,
        form.title,
        form.comment
      );
      if (!validation.isValid) {
        setError(validation.error || 'Invalid review data.');
        return false;
      }

      setLoading(true);
      try {
        updateReview(reviewId, {
          rating: form.rating,
          title: form.title?.trim() || undefined,
          comment: form.comment.trim(),
          images: form.images?.length ? form.images : undefined,
        });
        return true;
      } catch (err: any) {
        setError(err?.message || 'Failed to update review.');
        return false;
      } finally {
        setLoading(false);
      }
    },
    [updateReview]
  );

  const removeReview = useCallback(
    (reviewId: string) => {
      deleteReview(reviewId);
    },
    [deleteReview]
  );

  return {
    submitNewReview,
    editExistingReview,
    removeReview,
    loading,
    error,
  };
};
