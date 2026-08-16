import { StyleSheet } from 'react-native';
import { radius, spacing, fontSizes, fontWeights } from '@/theme';

export const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
    width: '100%',
  },
  label: {
    marginBottom: spacing.xs,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    height: 48,
  },
  input: {
    flex: 1,
    fontSize: fontSizes.md,
    fontWeight: fontWeights.regular,
    paddingVertical: 0,
    height: '100%',
    textAlignVertical: 'center',
  },
  iconLeft: {
    marginRight: spacing.sm,
  },
  iconRight: {
    marginLeft: spacing.sm,
  },
  errorText: {
    marginTop: spacing.xxs,
  },
});
