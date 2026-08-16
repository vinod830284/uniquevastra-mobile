import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from '@/theme';

export const styles = StyleSheet.create({
  scrollContent: {
    padding: spacing.lg,
  },
  statusHeaderBox: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statusHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  estDateText: {
    marginTop: spacing.xs + 2,
  },
  trackBarBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.gray100,
    borderRadius: radius.xs,
    padding: spacing.md,
    marginTop: spacing.md,
  },
  trackBarText: {
    flex: 1,
    marginLeft: spacing.xs,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: 13,
    letterSpacing: 0.5,
    marginBottom: spacing.xs,
  },
  actionContainer: {
    marginVertical: spacing.md,
  },
  cancelBtn: {
    borderColor: colors.error,
  },
});
