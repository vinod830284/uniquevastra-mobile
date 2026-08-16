import { StyleSheet } from 'react-native';
import { spacing } from '@/theme';

export const styles = StyleSheet.create({
  container: {
    marginVertical: spacing.xl,
  },
  title: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  listContent: {
    paddingLeft: spacing.lg,
    paddingRight: spacing.sm,
  },
  cardWrapper: {
    marginRight: spacing.md,
  },
});
