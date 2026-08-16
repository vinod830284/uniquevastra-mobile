import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from '@/theme';

export const styles = StyleSheet.create({
  topHeader: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
    backgroundColor: colors.surface,
  },
  countText: {
    marginTop: 3,
    letterSpacing: 0.3,
  },
  controlBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.sm,
    height: 48,
  },
  controlBtn: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    position: 'relative',
  },
  controlBtnText: {
    marginLeft: spacing.xs + 2,
    letterSpacing: 1.2,
    fontSize: 12,
  },
  activeDot: {
    width: 6,
    height: 6,
    borderRadius: radius.full,
    backgroundColor: '#C5A880',
    position: 'absolute',
    top: 14,
    right: 28,
  },
  dividerVertical: {
    width: 1,
    height: 20,
    backgroundColor: colors.border,
  },
});
