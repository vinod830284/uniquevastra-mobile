export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  avatar?: string;
  createdAt: string;
}

export interface ProfileStoreState {
  user: User | null;
  hydrated: boolean;

  // Actions
  hydrate: () => Promise<void>;
  updateProfile: (userData: Partial<User>) => void;
  setUser: (user: User) => void;
  clearUser: () => void;
}
