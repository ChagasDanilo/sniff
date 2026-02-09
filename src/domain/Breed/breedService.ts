import { client } from '@/api/client';
import { Breed } from '@/models/Breed';
import { Image } from '@/models/Image';

export async function getBreeds(limit = 20, page = 0): Promise<Breed[]> {
  const response = await client.get<Breed[]>('/breeds', {
    params: { limit, page },
  });
  return response.data;
}

export async function searchBreeds(query: string): Promise<Breed[]> {
  const response = await client.get<Breed[]>('/breeds/search', {
    params: { q: query },
  });
  return response.data;
}

export async function getBreedById(id: number): Promise<Breed> {
  const response = await client.get<Breed>(`/breeds/${id}`);
  return response.data;
}

export async function getImages(
  limit = 10,
  page = 0,
  breed_id?: number,
): Promise<Image[]> {
  const params: any = { limit, page, order: 'DESC' };
  if (breed_id) {
    params.breed_ids = breed_id;
  }
  const response = await client.get<Image[]>('/images/search', {
    params,
  });
  return response.data;
}

export async function getImageById(id: string): Promise<Image> {
  const response = await client.get<Image>(`/images/${id}`);
  return response.data;
}
