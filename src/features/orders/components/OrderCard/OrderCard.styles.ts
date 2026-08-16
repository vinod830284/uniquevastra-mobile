import { StyleSheet } from 'react-native';
import { colors, radius, shadows, spacing } from '@/theme';

export const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.sm,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.sm,
  },
  body: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  thumbnail: {
    width: 60,
    height: 75,
    borderRadius: radius.xs,
    backgroundColor: colors.gray100,
    marginRight: spacing.md,
  },
  placeholderThumbnail: {
    width: 60,
    height: 75,
    borderRadius: radius.xs,
    backgroundColor: colors.gray100,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  info: {
    flex: 1,
  },
  price: {
    marginTop: 4,
    fontSize: 15,
  },
  footer: {
    marginTop: spacing.md,
  },
  viewBtn: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.xs + 2,
    borderRadius: radius.xs,
    alignItems: 'center',
  },
});
