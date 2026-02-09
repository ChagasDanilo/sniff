export interface MutationOptions<TData> {
  onSuccess?: (data: TData) => void;
  onError?: (message: string) => void;
  errorMessage?: string;
}

export enum QueryKeys {
  BreedList = 'BreedList',
  BreedById = 'BreedById',
  ImageList = 'ImageList',
  ImageById = 'ImageById',
  BreedFacts = 'BreedFacts',
  BreedHealthTips = 'BreedHealthTips',
}
