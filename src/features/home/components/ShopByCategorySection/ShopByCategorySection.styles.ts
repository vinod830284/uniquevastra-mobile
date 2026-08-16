import { StyleSheet } from 'react-native';
import { colors, radius, shadows, spacing } from '@/theme';

export const styles = StyleSheet.create({
  container: {
    marginVertical: spacing.lg,
  },
  header: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.sm,
  },
  title: {
    fontSize: 12,
    letterSpacing: 0.5,
  },
  listContent: {
    paddingHorizontal: spacing.lg,
  },
  card: {
    width: 120,
    height: 150,
    borderRadius: radius.md,
    overflow: 'hidden',
    marginRight: spacing.md,
    backgroundColor: colors.gray100,
    ...shadows.sm,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  cardOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0,0,0,0.35)',
    padding: spacing.xs + 2,
    justifyContent: 'flex-end',
  },
  categoryName: {
    fontSize: 13,
  },
});
