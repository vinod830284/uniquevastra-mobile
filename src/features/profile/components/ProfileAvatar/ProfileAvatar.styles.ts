import { StyleSheet } from 'react-native';
import { colors, shadows } from '@/theme';

export const styles = StyleSheet.create({
  avatarImage: {
    borderWidth: 2,
    borderColor: colors.primary,
  },
  initialsContainer: {
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.sm,
  },
});
