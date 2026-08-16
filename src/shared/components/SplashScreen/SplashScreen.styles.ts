import { StyleSheet } from 'react-native';
import { spacing } from '@/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  brandBox: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  emblemBorder: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  emblemInner: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },
  brandTitle: {
    fontSize: 30,
    letterSpacing: 4,
    marginBottom: spacing.xs,
  },
  tagline: {
    fontSize: 11,
    letterSpacing: 2.5,
    marginTop: spacing.xxs,
  },
  footer: {
    position: 'absolute',
    bottom: spacing.xxl + 10,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 11,
    letterSpacing: 1,
    marginTop: spacing.sm,
    opacity: 0.7,
  },
});
