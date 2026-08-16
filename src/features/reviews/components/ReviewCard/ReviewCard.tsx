import React from 'react';
import { Alert, Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { CheckCircle2, Edit3, Trash2, User as UserIcon } from 'lucide-react-native';
import { HelpfulButton } from '../HelpfulButton';
import { RatingStars } from '../RatingStars';
import { ReviewImageGrid } from '../ReviewImageGrid';
import { Review } from '../../types';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors, radius, spacing } from '@/theme';
import { styles } from './ReviewCard.styles';

export interface ReviewCardProps {
  review: Review;
  currentUserId?: string;
  onToggleHelpful: (reviewId: string) => void;
  onEditReview?: (review: Review) => void;
  onDeleteReview?: (reviewId: string) => void;
}

export const ReviewCard: React.FC<ReviewCardProps> = React.memo(
  ({
    review,
    currentUserId,
    onToggleHelpful,
    onEditReview,
    onDeleteReview,
  }) => {
    const isOwner = currentUserId && review.userId === currentUserId;

    const formattedDate = new Date(review.createdAt).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

    const handleDelete = () => {
      Alert.alert(
        'Delete Review',
        'Are you sure you want to delete your review?',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Delete',
            style: 'destructive',
            onPress: () => onDeleteReview?.(review.id),
          },
        ]
      );
    };

    return (
      <View style={styles.card}>
        {/* Header Row: User Info & Actions */}
        <View style={styles.headerRow}>
          <View style={styles.userCol}>
            {review.userAvatar ? (
              <Image source={{ uri: review.userAvatar }} style={styles.avatar} />
            ) : (
              <View style={styles.avatarFallback}>
                <UserIcon color={colors.textSecondary} size={16} />
              </View>
            )}

            <View style={styles.userNameCol}>
              <AppText style={styles.userName} variant="bodySmall" weight="700">
                {review.userName}
              </AppText>
              <AppText color={colors.textMuted} variant="caption">
                {formattedDate}
              </AppText>
            </View>
          </View>

          {/* Edit / Delete CTAs for Owner */}
          {isOwner && (
            <View style={styles.ownerActionsRow}>
              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.actionBtn}
                onPress={() => onEditReview?.(review)}
              >
                <Edit3 color={colors.primary} size={16} />
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.actionBtn}
                onPress={handleDelete}
              >
                <Trash2 color={colors.error} size={16} />
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Rating Stars & Verified Badge */}
        <View style={styles.ratingRow}>
          <RatingStars rating={review.rating} size={15} />

          {review.isVerifiedPurchase && (
            <View style={styles.verifiedBadge}>
              <CheckCircle2 color={colors.success} size={12} />
              <AppText color={colors.success} style={styles.verifiedText} variant="caption" weight="600">
                Verified Purchase
              </AppText>
            </View>
          )}
        </View>

        {/* Title */}
        {review.title && (
          <AppText style={styles.title} variant="bodySmall" weight="700">
            {review.title}
          </AppText>
        )}

        {/* Comment */}
        <AppText color={colors.textSecondary} style={styles.comment} variant="bodySmall">
          {review.comment}
        </AppText>

        {/* Image Grid */}
        <ReviewImageGrid images={review.images} />

        {/* Footer: Helpful CTA */}
        <View style={styles.footerRow}>
          <HelpfulButton
            helpfulCount={review.helpfulCount}
            isHelpful={review.isHelpful}
            onPress={() => onToggleHelpful(review.id)}
          />
        </View>
      </View>
    );
  }
);

ReviewCard.displayName = 'ReviewCard';
