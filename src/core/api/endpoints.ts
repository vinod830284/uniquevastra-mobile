// ============================================================================
// CENTRALIZED API ENDPOINTS REGISTRY FOR UNIQUEVASTRA MOBILE APP
// ============================================================================

export const ENDPOINTS = {
  // Authentication & Session
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    ME: '/auth/me',
  },

  // Banners & Promos
  BANNERS: {
    LIST: '/banners',
    BY_ID: (id: string) => `/banners/${id}`,
  },

  // Products & Catalog
  PRODUCTS: {
    LIST: '/products',
    DETAILS: (id: string) => `/products/${id}`,
    SEARCH: '/products/search',
    VARIANTS: (id: string) => `/products/${id}/variants`,
  },

  // Categories
  CATEGORIES: {
    LIST: '/categories',
    DETAILS: (id: string) => `/categories/${id}`,
  },

  // Cart Management
  CART: {
    GET: '/cart',
    ADD: '/cart/items',
    UPDATE: (itemId: string) => `/cart/items/${itemId}`,
    REMOVE: (itemId: string) => `/cart/items/${itemId}`,
    CLEAR: '/cart/clear',
  },

  // Address Management
  ADDRESSES: {
    LIST: '/addresses',
    CREATE: '/addresses',
    UPDATE: (id: string) => `/addresses/${id}`,
    DELETE: (id: string) => `/addresses/${id}`,
    SET_DEFAULT: (id: string) => `/addresses/${id}/default`,
  },

  // Checkout & Orders
  CHECKOUT: {
    VALIDATE: '/checkout/validate',
    CREATE_ORDER: '/checkout/order',
  },

  // Payments
  PAYMENT: {
    INITIATE: '/payments/initiate',
    VERIFY: '/payments/verify',
  },

  // Order History & Tracking
  ORDERS: {
    LIST: '/orders',
    DETAILS: (id: string) => `/orders/${id}`,
    TRACK: (id: string) => `/orders/${id}/track`,
  },

  // Coupons & Offers
  COUPONS: {
    VALIDATE: '/coupons/validate',
    LIST: '/coupons',
  },
} as const;
