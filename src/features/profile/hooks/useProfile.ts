import { useProfileStore } from '../store/profileStore';

export const useProfile = () => {
  const user = useProfileStore((state) => state.user);
  const hydrated = useProfileStore((state) => state.hydrated);
  const updateProfile = useProfileStore((state) => state.updateProfile);
  const setUser = useProfileStore((state) => state.setUser);
  const clearUser = useProfileStore((state) => state.clearUser);

  const fullName = user ? `${user.firstName} ${user.lastName}`.trim() : 'Guest User';
  const initials = user
    ? `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase()
    : 'GU';

  return {
    user,
    fullName,
    initials,
    hydrated,
    updateProfile,
    setUser,
    clearUser,
  };
};
