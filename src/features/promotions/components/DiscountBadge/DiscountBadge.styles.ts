import { StyleSheet } from 'react-native';
import { radius, spacing } from '@/theme';

export const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: spacing.xs + 2,
    paddingVertical: spacing.xxs + 1,
    borderRadius: radius.xs,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 10,
    letterSpacing: 0.5,
  },
});
