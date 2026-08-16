import React, { useState } from 'react';
import {
  Alert,
  Image,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Camera, X } from 'lucide-react-native';
import { styles } from './WriteReviewScreen.styles';
import { RatingStars } from '../../components/RatingStars';
import { useWriteReview } from '../../hooks/useWriteReview';
import { MainStackParamList } from '@/app/navigation/types';
import { AppButton } from '@/shared/components/AppButton/AppButton';
import { AppHeader } from '@/shared/components/AppHeader/AppHeader';
import { AppInput } from '@/shared/components/AppInput/AppInput';
import { AppScreen } from '@/shared/components/AppScreen/AppScreen';
import { AppText } from '@/shared/components/AppText/AppText';
import { showToast } from '@/shared/utils/toast';
import { colors } from '@/theme';

type RouteProps = RouteProp<MainStackParamList, 'WriteReviewScreen'>;
type NavigationProp = NativeStackNavigationProp<MainStackParamList>;

// Sample mock gallery photos available for local picker simulation
const SAMPLE_LOCAL_PHOTOS = [
  'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=800&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&auto=format&fit=crop&q=80',
];

export const WriteReviewScreen: React.FC = () => {
  const route = useRoute<RouteProps>();
  const navigation = useNavigation<NavigationProp>();
  const { productId, initialReview } = route.params;

  const isEditing = !!initialReview;

  const [rating, setRating] = useState<number>(initialReview?.rating || 0);
  const [title, setTitle] = useState<string>(initialReview?.title || '');
  const [comment, setComment] = useState<string>(initialReview?.comment || '');
  const [selectedPhotos, setSelectedPhotos] = useState<string[]>(
    initialReview?.images || []
  );

  const { submitNewReview, editExistingReview, loading, error } = useWriteReview();

  const handleAddPhoto = () => {
    if (selectedPhotos.length >= 4) {
      showToast.info('Photo Limit Reached', {
        description: 'You can attach up to 4 photos per review.',
      });
      return;
    }

    const nextPhoto = SAMPLE_LOCAL_PHOTOS[selectedPhotos.length % SAMPLE_LOCAL_PHOTOS.length];
    setSelectedPhotos([...selectedPhotos, nextPhoto]);
  };

  const handleRemovePhoto = (index: number) => {
    setSelectedPhotos(selectedPhotos.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    if (isEditing && initialReview) {
      const success = editExistingReview(initialReview.id, {
        rating,
        title,
        comment,
        images: selectedPhotos,
      });

      if (success) {
        showToast.success('Review Updated! 🎉', {
          description: 'Your review has been updated successfully.',
        });
        navigation.goBack();
      }
    } else {
      const created = submitNewReview(productId, {
        rating,
        title,
        comment,
        images: selectedPhotos,
      });

      if (created) {
        showToast.success('Review Submitted! 🎉', {
          description: 'Thank you for sharing your experience with UniqueVastra.',
        });
        navigation.goBack();
      }
    }
  };

  return (
    <AppScreen edges={['top', 'left', 'right']}>
      <AppHeader
        showBack
        title={isEditing ? 'Edit Your Review' : 'Write a Review'}
        onBackPress={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Rating Picker */}
        <View style={styles.card}>
          <AppText style={styles.sectionTitle} variant="subtitle" weight="700">
            YOUR OVERALL RATING *
          </AppText>
          <View style={styles.starsWrapper}>
            <RatingStars
              interactive
              rating={rating}
              size={36}
              onSelectRating={(r) => setRating(r)}
            />
          </View>
          {rating > 0 ? (
            <AppText color={colors.accent} style={styles.ratingText} variant="caption" weight="700">
              {rating === 5
                ? '5 Stars — Excellent!'
                : rating === 4
                ? '4 Stars — Very Good'
                : rating === 3
                ? '3 Stars — Average'
                : rating === 2
                ? '2 Stars — Poor'
                : '1 Star — Terrible'}
            </AppText>
          ) : (
            <AppText color={colors.textMuted} style={styles.ratingText} variant="caption">
              Tap stars to rate from 1 to 5
            </AppText>
          )}
        </View>

        {/* Validation Error */}
        {error && (
          <View style={styles.errorBox}>
            <AppText color={colors.error} variant="bodySmall" weight="700">
              ⚠️ {error}
            </AppText>
          </View>
        )}

        {/* Form Fields */}
        <View style={styles.formCard}>
          <AppInput
            label="REVIEW HEADLINE (OPTIONAL)"
            maxLength={100}
            placeholder="e.g. Great quality and fitting!"
            value={title}
            onChangeText={setTitle}
          />

          <AppInput
            multiline
            label="YOUR REVIEW COMMENT *"
            maxLength={1000}
            numberOfLines={5}
            placeholder="Tell us about the fabric quality, sizing fit, durability, and comfort..."
            style={styles.textArea}
            value={comment}
            onChangeText={setComment}
          />

          {/* Photo Attachment Section */}
          <AppText style={styles.photoLabel} variant="subtitle" weight="700">
            ADD PHOTOS ({selectedPhotos.length}/4)
          </AppText>

          <View style={styles.photoRow}>
            {selectedPhotos.map((url, idx) => (
              <View key={`${url}_${idx}`} style={styles.photoThumbWrapper}>
                <Image source={{ uri: url }} style={styles.photoThumb} />
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={styles.removePhotoBtn}
                  onPress={() => handleRemovePhoto(idx)}
                >
                  <X color={colors.surface} size={12} />
                </TouchableOpacity>
              </View>
            ))}

            {selectedPhotos.length < 4 && (
              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.addPhotoBtn}
                onPress={handleAddPhoto}
              >
                <Camera color={colors.primary} size={22} />
                <AppText color={colors.primary} style={styles.addPhotoText} variant="caption" weight="600">
                  + Add
                </AppText>
              </TouchableOpacity>
            )}
          </View>

          <AppButton
            loading={loading}
            size="lg"
            style={styles.submitBtn}
            title={isEditing ? 'UPDATE REVIEW' : 'SUBMIT REVIEW'}
            variant="primary"
            onPress={handleSubmit}
          />
        </View>
      </ScrollView>
    </AppScreen>
  );
};
