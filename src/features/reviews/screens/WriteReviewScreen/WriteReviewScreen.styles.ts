import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from '@/theme';

export const styles = StyleSheet.create({
  scrollContent: {
    padding: spacing.lg,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.lg,
    alignItems: 'center',
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  sectionTitle: {
    fontSize: 11,
    letterSpacing: 0.5,
    marginBottom: spacing.md,
  },
  starsWrapper: {
    marginVertical: spacing.xs,
  },
  ratingText: {
    marginTop: spacing.xs,
  },
  errorBox: {
    backgroundColor: colors.errorLight,
    padding: spacing.md,
    borderRadius: radius.sm,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.error,
  },
  formCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  textArea: {
    minHeight: 110,
    textAlignVertical: 'top',
  },
  photoLabel: {
    fontSize: 11,
    letterSpacing: 0.5,
    marginTop: spacing.md,
    marginBottom: spacing.xs + 2,
  },
  photoRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: spacing.lg,
  },
  photoThumbWrapper: {
    width: 68,
    height: 68,
    borderRadius: radius.xs,
    marginRight: spacing.sm,
    marginBottom: spacing.xs,
    position: 'relative',
  },
  photoThumb: {
    width: '100%',
    height: '100%',
    borderRadius: radius.xs,
  },
  removePhotoBtn: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: colors.primary,
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addPhotoBtn: {
    width: 68,
    height: 68,
    borderRadius: radius.xs,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.gray100,
  },
  addPhotoText: {
    fontSize: 10,
    marginTop: 2,
  },
  submitBtn: {
    marginTop: spacing.md,
  },
});
