import { create } from 'zustand';
import type { ClinicianUser } from '@/types';

interface UserStore {
  currentUser: ClinicianUser | null;
  
  // Actions
  setUser: (user: ClinicianUser) => void;
}

export const useUserStore = create<UserStore>((set) => ({
  currentUser: null,
  
  setUser: (user) => set({ currentUser: user }),
}));

