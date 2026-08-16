import { StyleSheet } from 'react-native';
import { colors, radius, shadows, spacing } from '@/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.lg,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.surface,
  },
  card: {
    width: '100%',
    alignItems: 'center',
    padding: spacing.xl,
  },
  iconCircle: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: colors.success,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
    ...shadows.md,
  },
  title: {
    fontSize: 26,
    marginBottom: spacing.xs,
  },
  subtitle: {
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: spacing.lg,
  },
  orderBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.gray100,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.md,
    marginBottom: spacing.xs,
  },
  orderNumberText: {
    marginLeft: spacing.xs,
    fontSize: 15,
  },
  estDate: {
    marginBottom: spacing.xxl,
  },
  buttonCol: {
    width: '100%',
  },
  btnMargin: {
    marginBottom: spacing.md,
  },
});
