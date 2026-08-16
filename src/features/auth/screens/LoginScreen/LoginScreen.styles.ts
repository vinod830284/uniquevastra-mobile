import { StyleSheet } from 'react-native';
import { colors, spacing } from '@/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.xxl,
  },
  brandHeader: {
    marginBottom: spacing.xxxl,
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
    marginBottom: spacing.xl,
  },
  btn: {
    marginTop: spacing.md,
  },
  linkContainer: {
    marginTop: spacing.xl,
    paddingVertical: spacing.sm,
  },
});
