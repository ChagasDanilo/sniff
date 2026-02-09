import {
  ActivityIndicator,
  Box,
  Container,
  ScrollList,
  SearchTextInput,
  Text,
} from '@/src/components';
import { BreedCard } from '@/src/components/BreedCard';
import { Pressable } from 'react-native';
import { useBreedListViewModel } from './viewModel';

export const HomeScreen = () => {
  const {
    refList,
    refListFavorites,
    breeds,
    favorites,
    viewMode,
    setViewMode,
    isLoading,
    isError,
    loadMore,
    isFetchingNextPage,
    setSearchQuery,
    refetch,
  } = useBreedListViewModel();

  return (
    <Container isLoading={false} hideSafeAreaBottom padding="s16">
      <SearchTextInput
        onSearch={setSearchQuery}
        placeholder="Search breeds..."
        clearButtonMode="while-editing"
        boxProps={{ marginBottom: 's16' }}
        autoCorrect={false}
      />

      {/* View Toggle */}
      <Box
        flexDirection="row"
        marginBottom="s16"
        backgroundColor="backgroundSurface"
        padding="s4"
        borderRadius="s12"
      >
        <Pressable style={{ flex: 1 }} onPress={() => setViewMode('all')}>
          <Box
            paddingVertical="s8"
            alignItems="center"
            backgroundColor={
              viewMode === 'all' ? 'backgroundOriginal' : 'transparent'
            }
            borderRadius="s8"
          >
            <Text
              preset="paragraphMedium"
              fontWeight={viewMode === 'all' ? 'bold' : 'regular'}
              color={viewMode === 'all' ? 'primaryOriginal' : 'textOpacity'}
            >
              All Breeds
            </Text>
          </Box>
        </Pressable>
        <Pressable style={{ flex: 1 }} onPress={() => setViewMode('favorites')}>
          <Box
            paddingVertical="s8"
            alignItems="center"
            backgroundColor={
              viewMode === 'favorites' ? 'backgroundOriginal' : 'transparent'
            }
            borderRadius="s8"
          >
            <Text
              preset="paragraphMedium"
              fontWeight={viewMode === 'favorites' ? 'bold' : 'regular'}
              color={
                viewMode === 'favorites' ? 'primaryOriginal' : 'textOpacity'
              }
            >
              Favorites
            </Text>
          </Box>
        </Pressable>
      </Box>

      {viewMode === 'all' ? (
        <ScrollList
          refList={refList}
          isLoading={isLoading}
          isError={isError}
          values={breeds}
          keyExtractor={(item) => item?.id?.toString()}
          renderItem={({ item }) => <BreedCard breed={item} />}
          flatListProps={{
            numColumns: 2,
            columnWrapperStyle: {
              justifyContent: 'space-between',
            },
            onEndReached: loadMore,
            onEndReachedThreshold: 0.5,
          }}
          emptyListProps={{
            emptyMessage: 'No breeds found',
            errorMessage: 'Error loading breeds',
          }}
          ListFooterComponent={
            isFetchingNextPage ? (
              <Box padding="s16">
                <ActivityIndicator />
              </Box>
            ) : null
          }
          onRefresh={refetch}
        />
      ) : (
        <ScrollList
          refList={refListFavorites}
          isLoading={false}
          isError={false}
          values={favorites}
          keyExtractor={(item) => item?.id?.toString()}
          renderItem={({ item }) => <BreedCard breed={item} />}
          flatListProps={{
            numColumns: 2,
            columnWrapperStyle: {
              justifyContent: 'space-between',
            },
          }}
          emptyListProps={{
            emptyMessage: 'No favorites yet',
            errorMessage: '',
          }}
        />
      )}
    </Container>
  );
};
