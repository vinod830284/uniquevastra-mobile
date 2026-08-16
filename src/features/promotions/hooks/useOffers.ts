import { useEffect, useState } from 'react';
import { couponRepository } from '../services/couponRepository';
import { Offer } from '../types';

export const useOffers = () => {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    couponRepository.getOffers().then((data) => {
      setOffers(data);
      setLoading(false);
    });
  }, []);

  return {
    offers,
    loading,
  };
};
