import { StyleSheet } from 'react-native';
import { colors, radius, spacing, dimensions } from '@/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  brandPlaceholder: {
    width: 140,
    height: 24,
    backgroundColor: colors.gray200,
    borderRadius: radius.xs,
  },
  iconPlaceholder: {
    width: 60,
    height: 24,
    backgroundColor: colors.gray200,
    borderRadius: radius.xs,
  },
  searchPlaceholder: {
    width: '100%',
    height: 44,
    backgroundColor: colors.gray200,
    borderRadius: radius.full,
    marginBottom: spacing.lg,
  },
  heroPlaceholder: {
    width: '100%',
    height: 220,
    backgroundColor: colors.gray200,
    borderRadius: radius.md,
    marginBottom: spacing.xl,
  },
  sectionHeader: {
    marginBottom: spacing.md,
  },
  titlePlaceholder: {
    width: 120,
    height: 16,
    backgroundColor: colors.gray200,
    borderRadius: radius.xs,
  },
  categoryRow: {
    flexDirection: 'row',
    marginBottom: spacing.xl,
  },
  categoryCard: {
    width: 110,
    height: 140,
    backgroundColor: colors.gray200,
    borderRadius: radius.md,
    marginRight: spacing.md,
  },
  productRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  productCard: {
    width: (dimensions.screenWidth - spacing.lg * 2 - spacing.md) / 2,
    height: 220,
    backgroundColor: colors.gray200,
    borderRadius: radius.md,
  },
});
