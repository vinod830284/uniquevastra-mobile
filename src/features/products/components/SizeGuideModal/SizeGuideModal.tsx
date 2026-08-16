import React from 'react';
import {
  Modal,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { X } from 'lucide-react-native';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, shadows, spacing } from '@/theme';
import { styles } from './SizeGuideModal.styles';

export interface SizeGuideModalProps {
  visible: boolean;
  onClose: () => void;
  sizeChart?: { size: string; chest: string; length: string; shoulder: string }[];
}

const DEFAULT_SIZE_CHART = [
  { size: 'S', chest: '42 in', length: '28 in', shoulder: '20 in' },
  { size: 'M', chest: '44 in', length: '29 in', shoulder: '21 in' },
  { size: 'L', chest: '46 in', length: '30 in', shoulder: '22 in' },
  { size: 'XL', chest: '48 in', length: '31 in', shoulder: '23 in' },
  { size: 'XXL', chest: '50 in', length: '32 in', shoulder: '24 in' },
];

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({
  visible,
  onClose,
  sizeChart = DEFAULT_SIZE_CHART,
}) => {
  return (
    <Modal
      transparent
      animationType="slide"
      visible={visible}
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.backdrop}>
          <TouchableWithoutFeedback>
            <View style={styles.container}>
              <View style={styles.header}>
                <View>
                  <AppText variant="h3" weight="700">
                    Oversized Fit Size Guide
                  </AppText>
                  <AppText color={colors.textSecondary} variant="caption">
                    Measurements in inches. Measure around fullest chest area.
                  </AppText>
                </View>
                <TouchableOpacity onPress={onClose}>
                  <X color={colors.textPrimary} size={22} />
                </TouchableOpacity>
              </View>

              {/* Data Table */}
              <View style={styles.table}>
                <View style={[styles.tableRow, styles.tableHeader]}>
                  <AppText style={styles.cell} variant="caption" weight="700">
                    SIZE
                  </AppText>
                  <AppText style={styles.cell} variant="caption" weight="700">
                    CHEST
                  </AppText>
                  <AppText style={styles.cell} variant="caption" weight="700">
                    LENGTH
                  </AppText>
                  <AppText style={styles.cell} variant="caption" weight="700">
                    SHOULDER
                  </AppText>
                </View>

                {sizeChart.map((row, idx) => (
                  <View
                    key={row.size}
                    style={[
                      styles.tableRow,
                      idx % 2 === 1 ? styles.evenRow : null,
                    ]}
                  >
                    <AppText style={styles.cell} variant="bodySmall" weight="700">
                      {row.size}
                    </AppText>
                    <AppText style={styles.cell} variant="bodySmall">
                      {row.chest}
                    </AppText>
                    <AppText style={styles.cell} variant="bodySmall">
                      {row.length}
                    </AppText>
                    <AppText style={styles.cell} variant="bodySmall">
                      {row.shoulder}
                    </AppText>
                  </View>
                ))}
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};
