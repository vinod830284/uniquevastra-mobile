export const lightColors = {
  // Brand colors
  primary: '#111111',
  primaryLight: '#2D2D2D',
  secondary: '#4B5563',
  accent: '#C5A880', // Champagne Gold / Luxury Accent
  accentLight: '#F4EBE1',

  // Backgrounds & Surfaces
  background: '#F9FAFB',
  surface: '#FFFFFF',
  card: '#FFFFFF',

  // Neutral Grayscale
  gray50: '#F9FAFB',
  gray100: '#F3F4F6',
  gray200: '#E5E7EB',
  gray300: '#D1D5DB',
  gray400: '#9CA3AF',
  gray500: '#6B7280',
  gray600: '#4B5563',
  gray700: '#374151',
  gray800: '#1F2937',
  gray900: '#111827',

  // Text colors
  textPrimary: '#111827',
  textSecondary: '#6B7280',
  textMuted: '#9CA3AF',
  textInverse: '#FFFFFF',
  textAccent: '#C5A880',

  // Borders & Dividers
  border: '#E5E7EB',
  divider: '#F3F4F6',

  // Functional / Status
  success: '#10B981',
  successLight: '#ECFDF5',
  warning: '#F59E0B',
  warningLight: '#FEF3C7',
  error: '#EF4444',
  errorLight: '#FEF2F2',
  disabled: '#E5E7EB',
  disabledText: '#9CA3AF',

  // Badges & Highlights
  saleTagBg: '#FEE2E2',
  saleTagText: '#DC2626',
  newTagBg: '#111111',
  newTagText: '#FFFFFF',

  // Overlays
  overlay: 'rgba(0, 0, 0, 0.4)',
  backdrop: 'rgba(0, 0, 0, 0.6)',
};

export const darkColors = {
  ...lightColors,
  primary: '#FFFFFF',
  primaryLight: '#E5E7EB',
  secondary: '#9CA3AF',
  background: '#121212',
  surface: '#1E1E1E',
  card: '#1E1E1E',
  textPrimary: '#F9FAFB',
  textSecondary: '#9CA3AF',
  textMuted: '#6B7280',
  textInverse: '#111827',
  border: '#2D2D2D',
  divider: '#2D2D2D',
};

export const colors = lightColors;

export type Colors = typeof colors;
