import React, { useCallback } from 'react';
import { FlatList, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { styles } from './OffersScreen.styles';
import { OfferCard } from '../../components/OfferCard';
import { useOffers } from '../../hooks/useOffers';
import { Offer } from '../../types';
import { MainStackParamList } from '@/app/navigation/types';
import { handleBannerAction } from '@/features/home/utils/homeActionUtils';
import { AppHeader } from '@/shared/components/AppHeader/AppHeader';
import { AppScreen } from '@/shared/components/AppScreen/AppScreen';
import { AppText } from '@/shared/components/AppText/AppText';
import { colors } from '@/theme';

type NavigationProp = NativeStackNavigationProp<MainStackParamList>;

export const OffersScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const { offers } = useOffers();

  const handleOfferPress = useCallback(
    (offer: Offer) => {
      handleBannerAction(navigation, offer.actionType, offer.actionId);
    },
    [navigation]
  );

  return (
    <AppScreen edges={['top', 'left', 'right']}>
      <AppHeader
        showBack
        title="Promotions & Special Deals"
        onBackPress={() => navigation.goBack()}
      />

      <FlatList
        contentContainerStyle={styles.listContent}
        data={offers}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <View style={styles.headerWrapper}>
            <AppText style={styles.title} variant="h2" weight="900">
              Exclusive Streetwear Deals
            </AppText>
            <AppText color={colors.textSecondary} style={styles.subtitle} variant="bodySmall">
              Limited time promotional campaigns, bundle offers, and seasonal drops.
            </AppText>
          </View>
        }
        renderItem={({ item }) => (
          <OfferCard offer={item} onPress={handleOfferPress} />
        )}
      />
    </AppScreen>
  );
};
