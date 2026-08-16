import { StyleSheet } from 'react-native';
import { colors, radius, shadows, spacing } from '@/theme';

export const styles = StyleSheet.create({
  card: {
    width: 110,
    height: 120,
    borderRadius: radius.md,
    overflow: 'hidden',
    marginRight: spacing.md,
    backgroundColor: colors.gray100,
    ...shadows.sm,
  },
  cardBg: {
    width: '100%',
    height: '100%',
  },
  cardImage: {
    borderRadius: radius.md,
  },
  fallbackBg: {
    flex: 1,
    backgroundColor: colors.primary,
    padding: spacing.sm,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.38)',
    padding: spacing.sm,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  categoryName: {
    fontSize: 12,
  },
});
