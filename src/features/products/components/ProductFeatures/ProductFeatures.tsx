import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Maximize2, RotateCcw, Shield, Shirt, Truck } from 'lucide-react-native';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './ProductFeatures.styles';

export interface FeatureItem {
  id: string;
  title: string;
  subtitle: string;
  iconName?: string;
}

export interface ProductFeaturesProps {
  features?: FeatureItem[];
}

const DEFAULT_FEATURES: FeatureItem[] = [
  { id: '1', title: '240 GSM Premium Fabric', subtitle: 'Heavyweight organic combed cotton', iconName: 'Shirt' },
  { id: '2', title: 'Oversized Silhouette', subtitle: 'Architectural streetwear drape', iconName: 'Maximize2' },
  { id: '3', title: '7-Day Easy Exchange', subtitle: 'Hassle-free size replacement', iconName: 'RotateCcw' },
  { id: '4', title: 'Express Delivery', subtitle: 'Dispatched within 24 hours', iconName: 'Truck' },
];

export const ProductFeatures: React.FC<ProductFeaturesProps> = React.memo(
  ({ features = DEFAULT_FEATURES }) => {
    const renderIcon = (name?: string) => {
      switch (name) {
        case 'Maximize2':
          return <Maximize2 color={colors.primary} size={20} />;
        case 'RotateCcw':
          return <RotateCcw color={colors.primary} size={20} />;
        case 'Truck':
          return <Truck color={colors.primary} size={20} />;
        case 'Shirt':
        default:
          return <Shirt color={colors.primary} size={20} />;
      }
    };

    return (
      <View style={styles.container}>
        {features.map((item) => (
          <View key={item.id} style={styles.featureItem}>
            <View style={styles.iconCircle}>{renderIcon(item.iconName)}</View>
            <View style={styles.textWrapper}>
              <AppText variant="bodySmall" weight="700">
                {item.title}
              </AppText>
              <AppText color={colors.textSecondary} variant="caption">
                {item.subtitle}
              </AppText>
            </View>
          </View>
        ))}
      </View>
    );
  }
);

ProductFeatures.displayName = 'ProductFeatures';
