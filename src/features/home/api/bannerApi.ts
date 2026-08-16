import { Banner } from '../types';
import { axiosHttpClient } from '@/core/api/axiosClient';
import { ENDPOINTS } from '@/core/api/endpoints';

export const bannerApi = {
  async getActiveBanners(): Promise<Banner[]> {
    try {
      const data = await axiosHttpClient.get<any>(ENDPOINTS.BANNERS.LIST);
      const list = Array.isArray(data) ? data : data?.data || [];

      if (Array.isArray(list)) {
        return list.map((b: any) => ({
          id: b.id,
          title: b.title,
          subtitle: b.subtitle || '',
          image: b.image,
          badge: b.badge || undefined,
          buttonText: b.buttonText || 'SHOP NOW',
          actionType: b.actionType || 'category',
          actionId: b.actionId || undefined,
        }));
      }
      return [];
    } catch (error) {
      console.warn('Backend API banner fetch error:', error);
      return [];
    }
  },
};
