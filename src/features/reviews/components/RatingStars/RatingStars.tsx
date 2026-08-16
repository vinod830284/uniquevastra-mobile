import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Star } from 'lucide-react-native';
import { colors, spacing } from '@/theme';
import { styles } from './RatingStars.styles';

export interface RatingStarsProps {
  rating: number; // 0 to 5
  size?: number;
  interactive?: boolean;
  onSelectRating?: (rating: number) => void;
  activeColor?: string;
  inactiveColor?: string;
}

export const RatingStars: React.FC<RatingStarsProps> = React.memo(
  ({
    rating,
    size = 16,
    interactive = false,
    onSelectRating,
    activeColor = '#F59E0B',
    inactiveColor = colors.gray300,
  }) => {
    const stars = [1, 2, 3, 4, 5];

    return (
      <View style={styles.container}>
        {stars.map((starIndex) => {
          const isFilled = rating >= starIndex;
          const isHalf = !isFilled && rating >= starIndex - 0.5;

          const starElement = (
            <Star
              color={isFilled || isHalf ? activeColor : inactiveColor}
              fill={isFilled ? activeColor : isHalf ? activeColor : 'transparent'}
              size={size}
              style={styles.star}
            />
          );

          if (interactive && onSelectRating) {
            return (
              <TouchableOpacity
                key={starIndex}
                activeOpacity={0.7}
                accessibilityLabel={`${starIndex} star rating`}
                accessibilityRole="button"
                onPress={() => onSelectRating(starIndex)}
              >
                {starElement}
              </TouchableOpacity>
            );
          }

          return <View key={starIndex}>{starElement}</View>;
        })}
      </View>
    );
  }
);

RatingStars.displayName = 'RatingStars';
