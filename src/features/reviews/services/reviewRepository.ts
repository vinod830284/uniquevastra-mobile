import { MOCK_REVIEWS } from '../data/mockReviews';
import { useReviewStore } from '../store/reviewStore';
import { Review } from '../types';

export interface IReviewRepository {
  getReviewsByProductId(productId: string): Promise<Review[]>;
  getAllReviews(): Promise<Review[]>;
}

export class MockLocalReviewRepository implements IReviewRepository {
  async getReviewsByProductId(productId: string): Promise<Review[]> {
    await this.delay(100);

    const storeUserReviews = useReviewStore.getState().userReviews;
    const helpfulIds = useReviewStore.getState().helpfulReviewIds;

    const baseMock = MOCK_REVIEWS.filter((r) => r.productId === productId);
    const userForProduct = storeUserReviews.filter((r) => r.productId === productId);

    const merged = [...userForProduct, ...baseMock];

    // Overlay local helpful state
    return merged.map((review) => {
      const isHelpful = helpfulIds.includes(review.id);
      return {
        ...review,
        isHelpful,
        helpfulCount: isHelpful ? review.helpfulCount + 1 : review.helpfulCount,
      };
    });
  }

  async getAllReviews(): Promise<Review[]> {
    await this.delay(100);

    const storeUserReviews = useReviewStore.getState().userReviews;
    const helpfulIds = useReviewStore.getState().helpfulReviewIds;

    const merged = [...storeUserReviews, ...MOCK_REVIEWS];

    return merged.map((review) => {
      const isHelpful = helpfulIds.includes(review.id);
      return {
        ...review,
        isHelpful,
        helpfulCount: isHelpful ? review.helpfulCount + 1 : review.helpfulCount,
      };
    });
  }

  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}

export const reviewRepository = new MockLocalReviewRepository();
