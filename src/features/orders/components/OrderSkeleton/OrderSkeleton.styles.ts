import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from '@/theme';

export const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderNumLine: {
    width: '40%',
    height: 14,
    backgroundColor: colors.gray200,
    borderRadius: radius.xs,
  },
  badgeLine: {
    width: '25%',
    height: 18,
    backgroundColor: colors.gray200,
    borderRadius: radius.xs,
  },
  divider: {
    height: 1,
    backgroundColor: colors.gray200,
    marginVertical: spacing.sm,
  },
  body: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  imagePlaceholder: {
    width: 60,
    height: 75,
    borderRadius: radius.xs,
    backgroundColor: colors.gray200,
    marginRight: spacing.md,
  },
  info: {
    flex: 1,
  },
  titleLine: {
    width: '80%',
    height: 14,
    backgroundColor: colors.gray200,
    borderRadius: radius.xs,
    marginBottom: 6,
  },
  subLine: {
    width: '50%',
    height: 10,
    backgroundColor: colors.gray200,
    borderRadius: radius.xs,
    marginBottom: 8,
  },
  priceLine: {
    width: '30%',
    height: 16,
    backgroundColor: colors.gray200,
    borderRadius: radius.xs,
  },
});
