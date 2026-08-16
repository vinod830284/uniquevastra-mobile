import { StyleSheet } from 'react-native';
import { spacing, dimensions } from '@/theme';

export const styles = StyleSheet.create({
  gridContent: {
    paddingHorizontal: dimensions.gridPadding,
    paddingTop: spacing.xs,
    paddingBottom: spacing.xxl,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  skeletonContainer: {
    paddingHorizontal: dimensions.gridPadding,
  },
  gridRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: spacing.md,
  },
  emptyWrapper: {
    flex: 1,
  },
  footerLoader: {
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  footerSpacing: {
    height: spacing.xl,
  },
});
