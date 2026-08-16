import { colors } from './colors';
import { dimensions } from './dimensions';
import { radius } from './radius';
import { shadows } from './shadows';
import { spacing } from './spacing';
import { fontSizes, fontWeights, lineHeights, typography } from './typography';

export const theme = {
  colors,
  typography,
  fontSizes,
  fontWeights,
  lineHeights,
  spacing,
  radius,
  shadows,
  dimensions,
} as const;

export type Theme = typeof theme;

export * from './colors';
export * from './dimensions';
export * from './radius';
export * from './shadows';
export * from './spacing';
export * from './typography';
