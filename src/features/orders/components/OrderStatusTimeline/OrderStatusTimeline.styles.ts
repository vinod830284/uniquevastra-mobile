import { StyleSheet } from 'react-native';
import { colors, spacing } from '@/theme';

export const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.sm,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.xs,
  },
  indicatorCol: {
    alignItems: 'center',
    width: 24,
    marginRight: spacing.md,
  },
  circle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
  },
  circleCompleted: {
    backgroundColor: colors.primary,
  },
  circleCancelled: {
    backgroundColor: colors.error,
  },
  circlePending: {
    backgroundColor: colors.gray100,
    borderWidth: 1,
    borderColor: colors.border,
  },
  line: {
    width: 2,
    height: 36,
    marginVertical: 2,
  },
  lineCompleted: {
    backgroundColor: colors.primary,
  },
  linePending: {
    backgroundColor: colors.gray200,
  },
  contentCol: {
    flex: 1,
    paddingBottom: spacing.sm,
  },
  description: {
    marginTop: 2,
  },
});
