import { CollectionBanner, PromotionalOffer } from '../types';

export const MOCK_COLLECTION_BANNER: CollectionBanner = {
  id: 'coll_01',
  title: 'THE DARK COLLECTION',
  subtitle: 'Minimal. Bold. Different.',
  description: 'Uncompromising silhouette craftsmanship. Engineered for creators who stand out in the dark.',
  image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop',
  buttonText: 'EXPLORE DARK COLLECTION',
  actionType: 'search',
  actionId: 'black',
};

export const MOCK_PROMOTIONAL_OFFER: PromotionalOffer = {
  id: 'off_01',
  title: 'GET 10% OFF YOUR FIRST LOOK',
  subtitle: 'Join the UniqueVastra creator community today.',
  code: 'UVFIRST',
  discountText: 'FLAT ₹500 OFF ON ₹1,499+',
  buttonText: 'USE COUPON NOW',
};
