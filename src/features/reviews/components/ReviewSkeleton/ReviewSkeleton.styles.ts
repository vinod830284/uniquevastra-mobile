import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from '@/theme';

export const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  card: {
    backgroundColor: colors.gray100,
    borderRadius: radius.md,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.gray200,
    marginRight: spacing.sm,
  },
  nameLine: {
    width: 120,
    height: 14,
    backgroundColor: colors.gray200,
    borderRadius: radius.xs,
  },
  starsLine: {
    width: 90,
    height: 14,
    backgroundColor: colors.gray200,
    borderRadius: radius.xs,
    marginBottom: spacing.sm,
  },
  bodyLine: {
    width: '100%',
    height: 12,
    backgroundColor: colors.gray200,
    borderRadius: radius.xs,
    marginBottom: 6,
  },
  bodyLineShort: {
    width: '60%',
    height: 12,
    backgroundColor: colors.gray200,
    borderRadius: radius.xs,
  },
});
