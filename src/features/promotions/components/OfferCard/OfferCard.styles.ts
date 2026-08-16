import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from '@/theme';

export const styles = StyleSheet.create({
  card: {
    height: 220,
    borderRadius: radius.md,
    overflow: 'hidden',
    marginBottom: spacing.lg,
  },
  imageBackground: {
    width: '100%',
    height: '100%',
  },
  image: {
    borderRadius: radius.md,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: spacing.lg,
    justifyContent: 'flex-end',
    alignItems: 'flex-start',
  },
  badge: {
    backgroundColor: colors.accent,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.xs,
    marginBottom: spacing.xs,
  },
  badgeText: {
    fontSize: 10,
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 22,
    color: colors.surface,
  },
  desc: {
    marginTop: 2,
    marginBottom: spacing.md,
    lineHeight: 18,
  },
  btn: {
    backgroundColor: colors.surface,
  },
});
