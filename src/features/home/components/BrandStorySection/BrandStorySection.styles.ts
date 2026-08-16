import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from '@/theme';

export const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.xl,
    marginHorizontal: spacing.lg,
    marginVertical: spacing.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  title: {
    fontSize: 20,
    letterSpacing: 1.5,
    marginTop: spacing.xs,
    textAlign: 'center',
  },
  body: {
    textAlign: 'center',
    marginTop: spacing.xs,
    lineHeight: 20,
  },
  bulletRow: {
    marginVertical: spacing.md,
    alignItems: 'center',
  },
  bullet: {
    marginBottom: 4,
  },
  btn: {
    width: '100%',
  },
});
