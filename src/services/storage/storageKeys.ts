export const STORAGE_KEYS = {
  CART: '@uniquevastra_cart',
  CART_ITEMS: '@uniquevastra_cart_items',
  APPLIED_COUPON: '@uniquevastra_applied_coupon',
  WISHLIST: '@uniquevastra_wishlist',
  WISHLIST_ITEMS: '@uniquevastra_wishlist_items',
  ADDRESSES: '@uniquevastra_addresses',
  DEFAULT_ADDRESS_ID: '@uniquevastra_default_address_id',
  ORDERS: '@uniquevastra_orders',
  USER_PROFILE: '@uniquevastra_user_profile',
  NOTIFICATIONS: '@uniquevastra_notifications',
  THEME_MODE: '@uniquevastra_theme_mode',
  SEARCH_HISTORY: '@uniquevastra_search_history',
  RECENTLY_VIEWED: '@uniquevastra_recently_viewed',
  REVIEWS: '@uniquevastra_reviews',
  USER_TOKEN: '@uniquevastra_auth_token',
} as const;

export type StorageKey = typeof STORAGE_KEYS[keyof typeof STORAGE_KEYS];
