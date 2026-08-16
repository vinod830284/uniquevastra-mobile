import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from '@/theme';

export const styles = StyleSheet.create({
  container: {
    height: 280,
    marginHorizontal: spacing.lg,
    marginVertical: spacing.xl,
    borderRadius: radius.md,
    overflow: 'hidden',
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
    backgroundColor: 'rgba(0,0,0,0.6)',
    padding: spacing.xl,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 26,
    color: colors.surface,
    letterSpacing: 2,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    marginTop: 4,
    textAlign: 'center',
  },
  desc: {
    textAlign: 'center',
    marginTop: spacing.xs,
    marginBottom: spacing.lg,
    lineHeight: 20,
    maxWidth: '90%',
  },
  btn: {
    backgroundColor: colors.surface,
    borderColor: colors.surface,
    paddingHorizontal: spacing.xl,
  },
});
