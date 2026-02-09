import { Breed } from '@/models/Breed';
import { useBreedList } from '@/src/domain/Breed/useCases/useBreedList';
import { useStore } from '@/src/store/useStore';
import { useMemo, useRef, useState } from 'react';
import { FlatList } from 'react-native';

export const useBreedListViewModel = () => {
  const refList = useRef<FlatList<Breed>>(null);
  const refListFavorites = useRef<FlatList<Breed>>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    refetch,
  } = useBreedList(searchQuery);

  const favorites = useStore((state) => state.favorites);
  const [viewMode, setViewMode] = useState<'all' | 'favorites'>('all');

  const breeds = useMemo(() => {
    return data?.pages.flat() || [];
  }, [data]);

  const loadMore = () => {
    if (hasNextPage && !isFetchingNextPage && !searchQuery) {
      fetchNextPage();
    }
  };

  return {
    refList,
    refListFavorites,
    breeds,
    favorites,
    viewMode,
    setViewMode,
    isLoading,
    isError: isError || false,
    loadMore,
    isFetchingNextPage,
    setSearchQuery,
    refetch,
  };
};
