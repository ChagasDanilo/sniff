import { QueryKeys } from '@/src/infra/infraTypes';
import { useInfiniteQuery } from '@tanstack/react-query';
import { getBreeds, searchBreeds } from '../breedService';

export function useBreedList(searchQuery?: string) {
  return useInfiniteQuery({
    queryKey: [QueryKeys.BreedList, searchQuery],
    queryFn: async ({ pageParam = 0 }) => {
      if (searchQuery) {
        return searchBreeds(searchQuery);
      }
      return getBreeds(20, pageParam);
    },
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) => {
      if (searchQuery) return undefined;
      if (lastPage.length < 20) return undefined;
      return allPages.length;
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}
