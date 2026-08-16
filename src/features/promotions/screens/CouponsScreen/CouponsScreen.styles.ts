import { StyleSheet } from 'react-native';
import { spacing } from '@/theme';

export const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  headerWrapper: {
    paddingTop: spacing.md,
    marginBottom: spacing.xs,
  },
  title: {
    fontSize: 18,
    marginBottom: spacing.xs,
  },
  sectionTitle: {
    fontSize: 11,
    letterSpacing: 0.5,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
});
