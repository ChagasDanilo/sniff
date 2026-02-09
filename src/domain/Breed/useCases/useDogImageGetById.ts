import { QueryKeys } from '@/src/infra/infraTypes';
import { useQuery } from '@tanstack/react-query';
import { getImageById } from '../breedService';

export function useDogImageGetById(id?: string) {
  return useQuery({
    queryKey: [QueryKeys.ImageById, id],
    queryFn: () => getImageById(id!),
    enabled: !!id,
  });
}
