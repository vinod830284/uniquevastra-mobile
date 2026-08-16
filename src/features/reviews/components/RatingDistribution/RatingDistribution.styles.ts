import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from '@/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingLeft: spacing.lg,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  starLabel: {
    width: 28,
    fontSize: 11,
  },
  track: {
    flex: 1,
    height: 8,
    backgroundColor: colors.gray100,
    borderRadius: radius.full,
    overflow: 'hidden',
    marginHorizontal: spacing.xs,
  },
  fill: {
    height: '100%',
    backgroundColor: '#F59E0B',
    borderRadius: radius.full,
  },
  pctText: {
    width: 52,
    fontSize: 10,
    textAlign: 'right',
  },
});
