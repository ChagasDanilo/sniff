import React from 'react';
import { FlatList, FlatListProps, RefreshControl } from 'react-native';

import { useScrollToTop } from '@react-navigation/native';

import { EmptyList, EmptyListProps } from './components/EmptyList';

export type ScrollListProps<ItemT> = {
  values: ItemT[];
  refList: React.RefObject<FlatList<ItemT> | null>;
  isLoading: boolean;
  isError: boolean;
  onRefresh?: () => void;
  keyExtractor: FlatListProps<ItemT>['keyExtractor'];
  renderItem: FlatListProps<ItemT>['renderItem'];
  flatListProps?: Omit<
    Partial<FlatListProps<ItemT>>,
    | 'renderItem'
    | 'data'
    | 'keyExtractor'
    | 'refreshing'
    | 'ref'
    | 'refreshControl'
    | 'ListFooterComponent'
    | 'ListHeaderComponent'
    | 'ItemSeparatorComponent'
    | 'emptyListProps'
    | 'onRefresh'
  >;
  emptyListProps?: Pick<EmptyListProps, 'emptyMessage' | 'errorMessage'>;
  ItemSeparatorComponent?: FlatListProps<ItemT>['ItemSeparatorComponent'];
  ListHeaderComponent?: FlatListProps<ItemT>['ListHeaderComponent'];
  ListFooterComponent?: FlatListProps<ItemT>['ListFooterComponent'];
};

export function ScrollList<ItemT>({
  values,
  refList,
  emptyListProps,
  isError,
  flatListProps,
  renderItem,
  isLoading,
  onRefresh,
  ItemSeparatorComponent,
  ListHeaderComponent,
  ListFooterComponent,
  keyExtractor,
}: ScrollListProps<ItemT>) {
  useScrollToTop(refList);

  return (
    <FlatList
      ref={refList}
      keyExtractor={keyExtractor}
      showsVerticalScrollIndicator={false}
      showsHorizontalScrollIndicator={false}
      bounces={onRefresh ? true : false}
      overScrollMode={onRefresh ? 'auto' : 'never'}
      data={values}
      renderItem={renderItem}
      onEndReachedThreshold={0.1}
      refreshing={isLoading}
      refreshControl={
        onRefresh ? (
          <RefreshControl refreshing={isLoading} onRefresh={onRefresh} />
        ) : undefined
      }
      ItemSeparatorComponent={ItemSeparatorComponent}
      ListEmptyComponent={
        <EmptyList
          refetch={onRefresh}
          error={isError}
          loading={isLoading}
          {...emptyListProps}
        />
      }
      {...flatListProps}
      contentContainerStyle={[
        {
          flex: values?.length === 0 ? 1 : undefined,
          paddingBottom: 100,
        },
        flatListProps?.contentContainerStyle,
      ]}
      ListHeaderComponent={ListHeaderComponent}
      ListFooterComponent={ListFooterComponent}
      style={{ flex: 1 }}
    />
  );
}
