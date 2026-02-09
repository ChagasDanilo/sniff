import React from 'react';

import { Box } from '@/components/Box';
import { ActivityIndicator } from '@/src/components/ActivityIndicator';
import { Button } from '@/src/components/Button';
import { Text } from '@/src/components/Text';

export interface EmptyListProps {
  loading: boolean;
  error: unknown;
  refetch?: () => void;
  emptyMessage?: string;
  errorMessage?: string;
}
export function EmptyList({
  loading,
  error,
  refetch,
  emptyMessage = 'No items to display',
  errorMessage = 'Failed to load list 😢',
}: EmptyListProps) {
  let component = (
    <Text semiBold preset="paragraphSmall" mb="s16" color="textOpacity">
      {emptyMessage}
    </Text>
  );

  if (loading) {
    component = <ActivityIndicator color="text" />;
  }

  if (error) {
    component = (
      <>
        <Text semiBold preset="paragraphSmall" mb="s16" color="textOpacity">
          {errorMessage}
        </Text>
        {refetch && (
          <Button
            title="Recarregar"
            preset="outline"
            onPress={refetch}
            alignSelf="stretch"
          />
        )}
      </>
    );
  }

  return (
    <Box
      flex={1}
      justifyContent="center"
      alignItems="center"
      marginHorizontal="s24"
    >
      {component}
    </Box>
  );
}
