import { create } from 'zustand';

interface UserAddress {
  id: string;
  name: string;
  address: string;
}

export interface UserState {
  firstName: string;
  lastName: string;
  phoneNumber: string;
  rating: number;
  addresses: UserAddress[];
  language: string;
  theme: string;
  sound: string;
  notifications: boolean;
  setLanguage: (lang: string) => void;
  setTheme: (theme: string) => void;
  setNotifications: (enabled: boolean) => void;
  clearUserData: () => void;
}

const mockInitialData = {
  firstName: 'Раяна',
  lastName: 'Райымкулова',
  phoneNumber: '+996 700 126 285',
  rating: 5.0,
  addresses: [
    { id: '1', name: 'Дом', address: 'ул. Боконбаева 249' },
    { id: '2', name: 'Работа', address: 'пр. Чуй 120' },
    { id: '3', name: 'Универ', address: 'пр. Манаса 66' },
  ],
  language: 'Русский',
  theme: 'Светлая',
  sound: 'Авто',
  notifications: true,
};

export const useUserStore = create<UserState>((set) => ({
  ...mockInitialData,
  setLanguage: (language: string) => set({ language }),
  setTheme: (theme: string) => set({ theme }),
  setNotifications: (notifications: boolean) => set({ notifications }),
  clearUserData: () => set(mockInitialData),
}));
