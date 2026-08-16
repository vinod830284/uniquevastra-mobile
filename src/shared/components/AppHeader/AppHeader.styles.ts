import { StyleSheet } from 'react-native';
import { colors, spacing, dimensions } from '@/theme';

export const styles = StyleSheet.create({
  container: {
    height: dimensions.headerHeight,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    width: '100%',
  },
  solidBg: {
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  transparentBg: {
    backgroundColor: 'transparent',
  },
  leftSlot: {
    flexDirection: 'row',
    alignItems: 'center',
    minWidth: 120,
  },
  brandTitle: {
    letterSpacing: 2,
    fontSize: 20,
  },
  centerSlot: {
    flex: 1,
    alignItems: 'center',
  },
  rightSlot: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    minWidth: 120,
  },
  actionGap: {
    marginRight: spacing.xs,
  },
});
