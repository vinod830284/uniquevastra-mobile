import { useAddressStore } from '../store/addressStore';

export const useAddresses = () => {
  const addresses = useAddressStore((state) => state.addresses);
  const defaultAddressId = useAddressStore((state) => state.defaultAddressId);
  const hydrated = useAddressStore((state) => state.hydrated);

  const addAddress = useAddressStore((state) => state.addAddress);
  const updateAddress = useAddressStore((state) => state.updateAddress);
  const removeAddress = useAddressStore((state) => state.removeAddress);
  const setDefaultAddress = useAddressStore((state) => state.setDefaultAddress);
  const getDefaultAddress = useAddressStore((state) => state.getDefaultAddress);

  const selectedDefault = getDefaultAddress();

  return {
    addresses,
    defaultAddressId,
    selectedDefault,
    hydrated,
    addAddress,
    updateAddress,
    removeAddress,
    setDefaultAddress,
  };
};
