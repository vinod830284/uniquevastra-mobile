import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Check, Clock, X } from 'lucide-react-native';
import { TrackingStep } from '../../utils/orderUtils';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './OrderStatusTimeline.styles';

export interface OrderStatusTimelineProps {
  steps: TrackingStep[];
}

export const OrderStatusTimeline: React.FC<OrderStatusTimelineProps> = React.memo(
  ({ steps }) => {
    return (
      <View style={styles.container}>
        {steps.map((step, index) => {
          const isLast = index === steps.length - 1;
          const isCancelled = step.status === 'Cancelled';

          return (
            <View key={step.status} style={styles.stepRow}>
              {/* Left Indicator Column */}
              <View style={styles.indicatorCol}>
                <View
                  style={[
                    styles.circle,
                    step.completed ? (isCancelled ? styles.circleCancelled : styles.circleCompleted) : styles.circlePending,
                  ]}
                >
                  {isCancelled ? (
                    <X color={colors.surface} size={12} />
                  ) : step.completed ? (
                    <Check color={colors.surface} size={12} />
                  ) : (
                    <Clock color={colors.gray400} size={10} />
                  )}
                </View>
                {!isLast && (
                  <View
                    style={[
                      styles.line,
                      step.completed ? styles.lineCompleted : styles.linePending,
                    ]}
                  />
                )}
              </View>

              {/* Right Content Column */}
              <View style={styles.contentCol}>
                <AppText
                  color={step.completed ? colors.textPrimary : colors.textMuted}
                  variant="bodySmall"
                  weight={step.completed || step.active ? '700' : '400'}
                >
                  {step.label}
                </AppText>
                <AppText
                  color={colors.textSecondary}
                  style={styles.description}
                  variant="caption"
                >
                  {step.description}
                </AppText>
              </View>
            </View>
          );
        })}
      </View>
    );
  }
);

OrderStatusTimeline.displayName = 'OrderStatusTimeline';
