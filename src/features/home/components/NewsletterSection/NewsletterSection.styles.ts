import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from '@/theme';

export const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.gray100,
    borderRadius: radius.md,
    padding: spacing.xl,
    marginHorizontal: spacing.lg,
    marginVertical: spacing.lg,
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    letterSpacing: 1,
    marginTop: spacing.xs,
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    marginTop: 2,
    marginBottom: spacing.md,
    lineHeight: 18,
  },
  formCol: {
    width: '100%',
  },
  successBox: {
    backgroundColor: colors.successLight,
    padding: spacing.md,
    borderRadius: radius.sm,
    width: '100%',
    alignItems: 'center',
  },
});
