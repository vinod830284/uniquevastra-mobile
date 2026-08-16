import { Dimensions, StyleSheet } from 'react-native';
import { colors, radius, spacing } from '@/theme';

const { width: WINDOW_WIDTH } = Dimensions.get('window');
const GALLERY_HEIGHT = WINDOW_WIDTH * 1.25;

export const styles = StyleSheet.create({
  container: {
    position: 'relative',
    width: WINDOW_WIDTH,
    height: GALLERY_HEIGHT,
    backgroundColor: colors.gray100,
  },
  imageItem: {
    width: WINDOW_WIDTH,
    height: GALLERY_HEIGHT,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  zoomHint: {
    position: 'absolute',
    bottom: spacing.md,
    right: spacing.lg,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    padding: spacing.xs + 2,
    borderRadius: radius.xs,
  },
  placeholderContainer: {
    width: WINDOW_WIDTH,
    backgroundColor: colors.gray100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    marginTop: spacing.xs,
    letterSpacing: 1.5,
  },
  pagination: {
    position: 'absolute',
    bottom: spacing.md,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
    marginHorizontal: 3,
  },
  activeDot: {
    width: 18,
    backgroundColor: colors.surface,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: '#000000',
    justifyContent: 'center',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xxl,
    paddingBottom: spacing.md,
    zIndex: 10,
  },
  closeBtn: {
    padding: spacing.xs,
  },
  modalSlide: {
    width: WINDOW_WIDTH,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullscreenImage: {
    width: WINDOW_WIDTH,
    height: '100%',
  },
});
