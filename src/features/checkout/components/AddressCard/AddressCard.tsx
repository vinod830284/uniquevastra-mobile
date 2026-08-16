import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Check, Edit2, MapPin, Trash2 } from 'lucide-react-native';
import { Address } from '../../types';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, shadows, spacing } from '@/theme';
import { styles } from './AddressCard.styles';

export interface AddressCardProps {
  address: Address;
  selected?: boolean;
  onSelect?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  showActions?: boolean;
}

export const AddressCard: React.FC<AddressCardProps> = React.memo(
  ({
    address,
    selected = false,
    onSelect,
    onEdit,
    onDelete,
    showActions = true,
  }) => {
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        accessibilityLabel={`Select address for ${address.fullName}`}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: selected }}
        disabled={!onSelect}
        style={[
          styles.card,
          selected ? styles.cardSelected : styles.cardUnselected,
        ]}
        onPress={onSelect}
      >
        <View style={styles.cardHeader}>
          <View style={styles.badgeRow}>
            <View style={styles.typeBadge}>
              <MapPin color={colors.primary} size={12} />
              <AppText color={colors.primary} style={styles.typeText} variant="caption" weight="700">
                {(address.addressType || address.type || 'Home').toUpperCase()}
              </AppText>
            </View>

            {address.isDefault && (
              <View style={styles.defaultBadge}>
                <AppText color={colors.accent} style={styles.defaultText} variant="caption" weight="700">
                  DEFAULT
                </AppText>
              </View>
            )}
          </View>

          {selected && (
            <View style={styles.checkCircle}>
              <Check color={colors.surface} size={12} />
            </View>
          )}
        </View>

        <AppText style={styles.name} variant="bodySmall" weight="800">
          {address.fullName}
        </AppText>

        <AppText color={colors.textSecondary} style={styles.addressLine} variant="bodySmall">
          {address.addressLine1}
          {address.addressLine2 ? `, ${address.addressLine2}` : ''}
        </AppText>

        <AppText color={colors.textSecondary} style={styles.cityState} variant="bodySmall">
          {address.city}, {address.state} - {address.postalCode}
        </AppText>

        <AppText color={colors.textMuted} style={styles.phone} variant="caption">
          Phone: {address.phoneNumber}
        </AppText>

        {showActions && (onEdit || onDelete) && (
          <View style={styles.actionRow}>
            {onEdit && (
              <TouchableOpacity
                activeOpacity={0.7}
                style={styles.actionBtn}
                onPress={onEdit}
              >
                <Edit2 color={colors.gray600} size={14} />
                <AppText color={colors.textSecondary} style={styles.actionLabel} variant="caption" weight="600">
                  Edit
                </AppText>
              </TouchableOpacity>
            )}

            {onDelete && !address.isDefault && (
              <TouchableOpacity
                activeOpacity={0.7}
                style={styles.actionBtn}
                onPress={onDelete}
              >
                <Trash2 color={colors.error} size={14} />
                <AppText color={colors.error} style={styles.actionLabel} variant="caption" weight="600">
                  Delete
                </AppText>
              </TouchableOpacity>
            )}
          </View>
        )}
      </TouchableOpacity>
    );
  }
);

AddressCard.displayName = 'AddressCard';
