import { BannerActionType } from '../types';
import { ScreenNames } from '@/app/navigation/screenNames';

export const handleBannerAction = (
  navigation: any,
  actionType: BannerActionType,
  actionId?: string
) => {
  if (!navigation) return;

  switch (actionType) {
    case 'category':
      navigation.navigate(ScreenNames.PRODUCT_LIST, {
        categoryId: actionId,
        title: actionId ? `${actionId.replace('cat_', '').toUpperCase()} COLLECTION` : 'COLLECTION',
      });
      break;

    case 'product':
      if (actionId) {
        navigation.navigate(ScreenNames.PRODUCT_DETAILS, { productId: actionId });
      } else {
        navigation.navigate(ScreenNames.MAIN_TABS, { screen: ScreenNames.TAB_CATEGORIES });
      }
      break;

    case 'search':
      navigation.navigate(ScreenNames.SEARCH_RESULTS, { query: actionId || '' });
      break;

    case 'collection':
      navigation.navigate(ScreenNames.PRODUCT_LIST, { title: 'Exclusive Collection' });
      break;

    case 'url':
    default:
      navigation.navigate(ScreenNames.MAIN_TABS, { screen: ScreenNames.TAB_CATEGORIES });
      break;
  }
};
