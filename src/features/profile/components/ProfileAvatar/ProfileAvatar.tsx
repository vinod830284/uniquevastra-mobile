import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, shadows } from '@/theme';
import { styles } from './ProfileAvatar.styles';

export interface ProfileAvatarProps {
  uri?: string;
  avatarUri?: string;
  initials: string;
  size?: number;
}

export const ProfileAvatar: React.FC<ProfileAvatarProps> = React.memo(
  ({ uri, avatarUri, initials, size = 72 }) => {
    const imageUri = avatarUri || uri;

    if (imageUri) {
      return (
        <Image
          source={{ uri: imageUri }}
          style={[styles.avatarImage, { width: size, height: size, borderRadius: size / 2 }]}
        />
      );
    }

    return (
      <View
        style={[
          styles.initialsContainer,
          { width: size, height: size, borderRadius: size / 2 },
        ]}
      >
        <AppText color={colors.surface} style={{ fontSize: size * 0.38 }} variant="h2" weight="900">
          {initials}
        </AppText>
      </View>
    );
  }
);

ProfileAvatar.displayName = 'ProfileAvatar';
