import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { ChevronRight, Star } from 'lucide-react-native';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './ReviewPreview.styles';

export interface ReviewItem {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface ReviewPreviewProps {
  rating: number;
  reviewCount: number;
  reviews?: ReviewItem[];
  onViewAllPress?: () => void;
}

const DEFAULT_REVIEWS: ReviewItem[] = [
  {
    id: 'r1',
    userName: 'Rohan Sharma',
    rating: 5,
    comment: 'The 240 GSM heavy cotton drape is unbelievable. Best oversized fit I have owned!',
    date: 'Aug 10, 2026',
  },
  {
    id: 'r2',
    userName: 'Ananya Verma',
    rating: 4.5,
    comment: 'Super soft material and premium packaging. Fast 2-day delivery.',
    date: 'Aug 04, 2026',
  },
];

export const ReviewPreview: React.FC<ReviewPreviewProps> = React.memo(
  ({ rating, reviewCount, reviews = DEFAULT_REVIEWS, onViewAllPress }) => {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <View style={styles.ratingBox}>
            <Star color="#F59E0B" fill="#F59E0B" size={18} />
            <AppText style={styles.ratingVal} variant="h3" weight="800">
              {rating}
            </AppText>
            <AppText color={colors.textSecondary} style={styles.reviewCountText} variant="caption">
              ({reviewCount} reviews)
            </AppText>
          </View>

          {onViewAllPress && (
            <TouchableOpacity
              activeOpacity={0.7}
              style={styles.viewAllBtn}
              onPress={onViewAllPress}
            >
              <AppText color={colors.accent} variant="bodySmall" weight="600">
                View All
              </AppText>
              <ChevronRight color={colors.accent} size={16} />
            </TouchableOpacity>
          )}
        </View>

        {/* Customer Reviews Samples */}
        {reviews.slice(0, 2).map((rev) => (
          <View key={rev.id} style={styles.reviewCard}>
            <View style={styles.reviewCardHeader}>
              <AppText variant="bodySmall" weight="700">
                {rev.userName}
              </AppText>
              <AppText color={colors.textMuted} variant="caption">
                {rev.date}
              </AppText>
            </View>
            <View style={styles.starRow}>
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  color="#F59E0B"
                  fill={i < Math.floor(rev.rating) ? '#F59E0B' : 'transparent'}
                  size={12}
                />
              ))}
            </View>
            <AppText color={colors.textSecondary} style={styles.comment} variant="bodySmall">
              "{rev.comment}"
            </AppText>
          </View>
        ))}
      </View>
    );
  }
);

ReviewPreview.displayName = 'ReviewPreview';
