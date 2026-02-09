import { QueryKeys } from '@/src/infra/infraTypes';
import { useQuery } from '@tanstack/react-query';
import { getBreedById } from '../breedService';

export function useBreedGetById(id: number) {
  return useQuery({
    queryKey: [QueryKeys.BreedById, id],
    queryFn: () => getBreedById(id),
    enabled: !!id,
  });
}
