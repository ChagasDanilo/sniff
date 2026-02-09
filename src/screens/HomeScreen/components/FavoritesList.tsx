import React from 'react';
import { FlatList } from 'react-native';

import { Breed } from '@/models/Breed';
import { Box, Text } from '@/src/components';
import { BreedCard } from '@/src/components/BreedCard';

interface Props {
  favorites: Breed[];
}

export const FavoritesList = ({ favorites }: Props) => {
  if (!favorites || favorites.length === 0) return null;

  return (
    <Box marginBottom="s24">
      <Text preset="headingSmall" marginBottom="s12" marginLeft="s4">
        Favorites
      </Text>
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={favorites}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Box marginRight="s16">
            <BreedCard breed={item} />
          </Box>
        )}
        contentContainerStyle={{ paddingHorizontal: 4 }}
      />
    </Box>
  );
};
