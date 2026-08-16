import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from '@/theme';

export const styles = StyleSheet.create({
  container: {
    marginVertical: spacing.lg,
  },
  sectionTitle: {
    marginBottom: spacing.xs,
  },
  descriptionText: {
    lineHeight: 22,
  },
  specBox: {
    backgroundColor: colors.gray100,
    borderRadius: radius.md,
    padding: spacing.md,
    marginTop: spacing.md,
  },
  specRow: {
    marginBottom: spacing.xs,
  },
  specLabel: {
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  specValue: {
    fontSize: 13,
  },
  careSection: {
    marginTop: spacing.xs,
  },
  careBullet: {
    fontSize: 12,
    marginTop: 2,
  },
});
