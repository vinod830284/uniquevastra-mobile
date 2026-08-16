import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from '@/theme';

export const styles = StyleSheet.create({
  container: {
    marginVertical: spacing.xs,
  },
  gridRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  thumbnailWrapper: {
    width: 64,
    height: 64,
    borderRadius: radius.xs,
    overflow: 'hidden',
    marginRight: spacing.xs + 2,
    marginBottom: spacing.xs,
    backgroundColor: colors.gray100,
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.95)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeBtn: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 10,
    padding: spacing.xs,
  },
  fullImage: {
    width: '90%',
    height: '75%',
  },
});
