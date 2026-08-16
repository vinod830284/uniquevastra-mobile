export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  title?: string;
  comment: string;
  images?: string[];
  createdAt: string;
  updatedAt?: string;
  isVerifiedPurchase: boolean;
  helpfulCount: number;
  isHelpful?: boolean;
}

export type ReviewSortOption =
  | 'relevant'
  | 'newest'
  | 'rating_desc'
  | 'rating_asc'
  | 'helpful';

export type ReviewFilterRating = 0 | 1 | 2 | 3 | 4 | 5;

export interface RatingDistributionData {
  average: number;
  total: number;
  counts: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
  };
  percentages: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
  };
}

export interface WriteReviewForm {
  rating: number;
  title?: string;
  comment: string;
  images?: string[];
}
