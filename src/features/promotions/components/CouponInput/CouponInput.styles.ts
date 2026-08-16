import { StyleSheet } from 'react-native';
import { spacing } from '@/theme';

export const styles = StyleSheet.create({
  container: {
    marginVertical: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  inputFlex: {
    flex: 1,
    marginRight: spacing.xs + 2,
  },
  applyBtn: {
    height: 48,
  },
  messageBox: {
    marginTop: 2,
  },
  viewCouponsRow: {
    marginTop: spacing.xs,
    alignItems: 'flex-end',
  },
});
