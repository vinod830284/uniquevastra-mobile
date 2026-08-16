import { StyleSheet } from 'react-native';
import { spacing } from '@/theme';

export const styles = StyleSheet.create({
  container: {
    marginVertical: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.xs + 2,
  },
  title: {
    fontSize: 12,
    letterSpacing: 0.5,
    marginLeft: spacing.xs,
  },
  listContent: {
    paddingHorizontal: spacing.lg,
  },
  cardWrapper: {
    marginRight: spacing.md,
  },
});
