import { useLocalSearchParams } from 'expo-router';

import { useBreedGetById } from '@/domain/Breed/useCases/useBreedGetById';

export const useDetailsViewModel = () => {
  const { id } = useLocalSearchParams();
  const stringId = Array.isArray(id) ? id[0] : id;
  const breedId = Number(stringId);

  const { data: breed, isLoading: isBreedLoading } = useBreedGetById(breedId);

  return {
    breed,
    isLoading: isBreedLoading,
  };
};
