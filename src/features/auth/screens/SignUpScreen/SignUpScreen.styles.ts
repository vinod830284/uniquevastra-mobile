import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from '@/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.xxl,
  },
  brandHeader: {
    marginBottom: spacing.xl,
  },
  brandTitle: {
    letterSpacing: 4,
  },
  brandSubtitle: {
    letterSpacing: 2,
    marginTop: spacing.xs,
  },
  form: {
    width: '100%',
  },
  title: {
    marginBottom: 4,
  },
  subtitle: {
    marginBottom: spacing.lg,
  },
  errorBox: {
    backgroundColor: colors.errorLight || '#FEE2E2',
    padding: spacing.md,
    borderRadius: radius.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.error,
  },
  btn: {
    marginTop: spacing.md,
  },
  linkContainer: {
    marginTop: spacing.xl,
    paddingVertical: spacing.sm,
  },
});
