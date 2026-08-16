import { Dimensions, StyleSheet } from 'react-native';
import { colors, radius, shadows, spacing } from '@/theme';

const { width: WINDOW_WIDTH } = Dimensions.get('window');
const BANNER_WIDTH = WINDOW_WIDTH - spacing.lg * 2;
const BANNER_HEIGHT = 190;

export const styles = StyleSheet.create({
  container: {
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  listContainer: {
    paddingHorizontal: spacing.lg,
  },
  bannerItem: {
    width: BANNER_WIDTH,
    height: BANNER_HEIGHT,
    borderRadius: radius.lg,
    overflow: 'hidden',
    marginRight: spacing.md,
    ...shadows.md,
  },
  bgImage: {
    width: '100%',
    height: '100%',
  },
  imageStyle: {
    borderRadius: radius.lg,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.48)',
    padding: spacing.lg,
    justifyContent: 'flex-end',
  },
  tagBadge: {
    backgroundColor: colors.accent,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 3,
    borderRadius: radius.xs,
    alignSelf: 'flex-start',
    marginBottom: spacing.xs,
  },
  tagText: {
    fontSize: 10,
    letterSpacing: 1.2,
    color: colors.primary,
  },
  title: {
    fontSize: 20,
  },
  subtitle: {
    marginTop: 2,
    marginBottom: spacing.sm,
  },
  ctaBtn: {
    alignSelf: 'flex-start',
    backgroundColor: colors.surface,
    borderColor: colors.surface,
    paddingHorizontal: spacing.md,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.gray300,
    marginHorizontal: 3,
  },
  activeDot: {
    width: 18,
    backgroundColor: colors.primary,
  },
});
