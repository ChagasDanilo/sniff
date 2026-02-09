import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { Breed } from '../models/Breed';

interface StoreState {
  favorites: Breed[];
  addFavorite: (breed: Breed) => void;
  removeFavorite: (breedId: number) => void;
  isFavorite: (breedId: number) => boolean;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      favorites: [],
      addFavorite: (breed) =>
        set((state) => ({ favorites: [...state.favorites, breed] })),
      removeFavorite: (breedId) =>
        set((state) => ({
          favorites: state.favorites.filter((b) => b.id !== breedId),
        })),
      isFavorite: (breedId) => get().favorites.some((b) => b.id === breedId),
    }),
    {
      name: 'favorites-storage',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
