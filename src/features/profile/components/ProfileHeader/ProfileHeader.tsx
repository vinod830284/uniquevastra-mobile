import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Edit2 } from 'lucide-react-native';
import { ProfileAvatar } from '../ProfileAvatar';
import { AppButton } from '@/shared/components/AppButton/AppButton';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './ProfileHeader.styles';

export interface ProfileHeaderProps {
  fullName: string;
  email: string;
  initials: string;
  avatarUri?: string;
  onEditPress: () => void;
}

export const ProfileHeader: React.FC<ProfileHeaderProps> = React.memo(
  ({ fullName, email, initials, avatarUri, onEditPress }) => {
    return (
      <View style={styles.container}>
        <ProfileAvatar avatarUri={avatarUri} initials={initials} size={76} />

        <View style={styles.infoCol}>
          <AppText style={styles.name} variant="h2" weight="900">
            {fullName}
          </AppText>
          <AppText color={colors.textSecondary} style={styles.email} variant="bodySmall">
            {email}
          </AppText>

          <AppButton
            leftIcon={<Edit2 color={colors.primary} size={14} />}
            size="sm"
            style={styles.editBtn}
            title="Edit Profile"
            variant="outline"
            onPress={onEditPress}
          />
        </View>
      </View>
    );
  }
);

ProfileHeader.displayName = 'ProfileHeader';
