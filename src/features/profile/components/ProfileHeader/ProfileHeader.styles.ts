import { StyleSheet } from 'react-native';
import { colors, spacing } from '@/theme';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  infoCol: {
    flex: 1,
    marginLeft: spacing.lg,
  },
  name: {
    fontSize: 20,
  },
  email: {
    marginTop: 2,
  },
  editBtn: {
    alignSelf: 'flex-start',
    marginTop: spacing.xs + 2,
    height: 32,
    paddingHorizontal: spacing.md,
  },
});
