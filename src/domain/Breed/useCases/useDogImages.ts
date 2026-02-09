import { QueryKeys } from '@/src/infra/infraTypes';
import { useQuery } from '@tanstack/react-query';
import { getImages } from '../breedService';

export function useDogImages(breedId?: number) {
  return useQuery({
    queryKey: [QueryKeys.ImageList, breedId],
    queryFn: () => getImages(10, 0, breedId),
    enabled: !!breedId,
  });
}
