import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

const GRID_PADDING = 16; // Padding on left and right edges
const GRID_GAP = 14;     // Distinct gap between the 2 columns

export const dimensions = {
  windowWidth: width,
  windowHeight: height,
  screenWidth: width,
  screenHeight: height,
  headerHeight: 56,
  tabBarHeight: 64,
  gridPadding: GRID_PADDING,
  gridGap: GRID_GAP,
  cardWidthGrid: (width - (GRID_PADDING * 2 + GRID_GAP)) / 2, // 2-column grid with distinct 14px channel
  cardAspectRatio: 0.75, // Standard fashion portrait aspect ratio (3:4)
} as const;

export type DimensionsTheme = typeof dimensions;
