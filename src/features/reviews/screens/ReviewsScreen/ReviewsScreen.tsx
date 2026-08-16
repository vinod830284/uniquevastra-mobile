import React, { useCallback } from 'react';
import { FlatList, View } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AlertCircle } from 'lucide-react-native';
import { styles } from './ReviewsScreen.styles';
import { RatingDistribution } from '../../components/RatingDistribution';
import { RatingSummary } from '../../components/RatingSummary';
import { ReviewCard } from '../../components/ReviewCard';
import { ReviewEmptyState } from '../../components/ReviewEmptyState';
import { ReviewFilter } from '../../components/ReviewFilter';
import { ReviewSkeleton } from '../../components/ReviewSkeleton';
import { ReviewSort } from '../../components/ReviewSort';
import { useReviews } from '../../hooks/useReviews';
import { useWriteReview } from '../../hooks/useWriteReview';
import { Review } from '../../types';
import { MainStackParamList } from '@/app/navigation/types';
import { useProfileStore } from '@/features/profile/store/profileStore';
import { AppButton } from '@/shared/components/AppButton/AppButton';
import { AppHeader } from '@/shared/components/AppHeader/AppHeader';
import { AppScreen } from '@/shared/components/AppScreen/AppScreen';
import { EmptyState } from '@/shared/components/EmptyState/EmptyState';
import { colors } from '@/theme';

type RouteProps = RouteProp<MainStackParamList, 'ReviewsScreen'>;
type NavigationProp = NativeStackNavigationProp<MainStackParamList>;

export const ReviewsScreen: React.FC = () => {
  const route = useRoute<RouteProps>();
  const navigation = useNavigation<NavigationProp>();
  const { productId } = route.params;

  const currentUser = useProfileStore((state) => state.user);
  const { removeReview } = useWriteReview();

  const {
    reviews,
    ratingDistribution,
    loading,
    error,
    sortOption,
    setSortOption,
    filterRating,
    setFilterRating,
    toggleHelpful,
    refresh,
  } = useReviews(productId);

  const handleWriteReviewPress = useCallback(() => {
    navigation.navigate('WriteReviewScreen', { productId });
  }, [navigation, productId]);

  const handleEditReviewPress = useCallback(
    (review: Review) => {
      navigation.navigate('WriteReviewScreen', {
        productId,
        initialReview: review,
      });
    },
    [navigation, productId]
  );

  const handleDeleteReviewPress = useCallback(
    (reviewId: string) => {
      removeReview(reviewId);
    },
    [removeReview]
  );

  if (loading) {
    return (
      <AppScreen edges={['top', 'left', 'right']}>
        <AppHeader showBack title="Customer Reviews" onBackPress={() => navigation.goBack()} />
        <ReviewSkeleton />
      </AppScreen>
    );
  }

  if (error) {
    return (
      <AppScreen edges={['top', 'left', 'right']}>
        <AppHeader showBack title="Customer Reviews" onBackPress={() => navigation.goBack()} />
        <EmptyState
          actionTitle="Try Again"
          icon={<AlertCircle color={colors.error} size={32} />}
          subtitle={error}
          title="Unable to Load Reviews"
          onActionPress={refresh}
        />
      </AppScreen>
    );
  }

  return (
    <AppScreen edges={['top', 'left', 'right']}>
      <AppHeader
        showBack
        title="Customer Reviews"
        onBackPress={() => navigation.goBack()}
      />

      <FlatList
        contentContainerStyle={styles.listContent}
        data={reviews}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <ReviewEmptyState onWriteReview={handleWriteReviewPress} />
        }
        ListHeaderComponent={
          <View style={styles.headerWrapper}>
            {/* Rating Summary + Distribution Card */}
            <View style={styles.summaryCard}>
              <RatingSummary distribution={ratingDistribution} />
              <RatingDistribution distribution={ratingDistribution} />
            </View>

            {/* Write a Review Button */}
            <View style={styles.writeButtonRow}>
              <AppButton
                size="md"
                title="WRITE A REVIEW"
                variant="primary"
                onPress={handleWriteReviewPress}
              />
            </View>

            {/* Filter Tabs & Sort Dropdown */}
            <ReviewFilter
              selectedRating={filterRating}
              onSelectRating={setFilterRating}
            />

            <ReviewSort
              currentSort={sortOption}
              onSelectSort={setSortOption}
            />
          </View>
        }
        renderItem={({ item }) => (
          <ReviewCard
            currentUserId={currentUser?.id || 'usr_current'}
            review={item}
            onDeleteReview={handleDeleteReviewPress}
            onEditReview={handleEditReviewPress}
            onToggleHelpful={toggleHelpful}
          />
        )}
      />
    </AppScreen>
  );
};
