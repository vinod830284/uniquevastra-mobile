import { Category, Product } from '@/shared/types/models';

export type BannerActionType =
  | 'category'
  | 'product'
  | 'search'
  | 'collection'
  | 'url';

export interface Banner {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  image: string;
  badge?: string;
  buttonText: string;
  actionType: BannerActionType;
  actionId?: string;
}

export interface CollectionBanner {
  id: string;
  title: string;
  subtitle: string;
  description?: string;
  image: string;
  buttonText: string;
  actionType: BannerActionType;
  actionId?: string;
}

export interface PromotionalOffer {
  id: string;
  title: string;
  subtitle: string;
  code: string;
  discountText: string;
  buttonText: string;
}

export interface HomeContent {
  heroBanners: Banner[];
  categories: Category[];
  newArrivals: Product[];
  trendingProducts: Product[];
  bestSellers: Product[];
  collectionBanner: CollectionBanner;
  offer: PromotionalOffer;
}

// Legacy compatibility interfaces
export interface BannerItem {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  ctaText: string;
  imageUrl: string;
  targetCategory?: string;
}

export interface OfferCampaign {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  discountBadge: string;
  ctaText: string;
  bgImageUrl: string;
}

export interface HomeDataState {
  banners: BannerItem[];
  categories: Category[];
  featuredProducts: Product[];
  newArrivals: Product[];
  offer: OfferCampaign | null;
  loading: boolean;
  error: string | null;
}
