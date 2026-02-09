import { useQuery } from '@tanstack/react-query';

import { QueryKeys } from '../infraTypes';

export interface UseListResult<TData> {
  list: TData;
  isError: boolean | null;
  isLoading: boolean;
  refresh: () => void;
}

interface ListOption {
  /**
   * Set this to `false` to disable automatic refetching when the query mounts or changes query keys.
   */
  enabled?: boolean;
  /**
   * The time in milliseconds after data is considered stale.
   */
  staleTime?: number;

  retry?: number | boolean;
}
/**
 * A custom hook to fetch a list of data using React Query.
 *
 * @template Data - The type of data being fetched.
 * @template DataParams - The type of parameters for the data fetching function.
 * @param queryKey - The unique key for the query.
 * @param getList - The function to fetch the list of data.
 * @param options - Optional configuration for the query.
 * @returns An object containing the list of data, loading state, error state, and a refresh function.
 */
export function useList<Data>(
  queryKey: readonly unknown[] | QueryKeys[],
  getList: (params: any) => Promise<Data>,
  options?: ListOption,
): UseListResult<Data> {
  const query = useQuery({
    queryKey,
    queryFn: (params) => getList(params),
    enabled: options?.enabled,
    staleTime: options?.staleTime,
    retry: options?.retry,
  });

  return {
    list: query.data as Data,
    isError: query?.isError || false,
    isLoading: query.isLoading,
    refresh: query.refetch,
  };
}
