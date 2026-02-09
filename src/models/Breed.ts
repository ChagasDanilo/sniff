export interface Breed {
  id: number;
  name: string;
  bred_for?: string;
  breed_group?: string;
  life_span?: string;
  temperament?: string;
  origin?: string;
  description?: string;
  history?: string;
  country_code?: string;
  reference_image_id?: string;
  weight?: {
    imperial: string;
    metric: string;
  };
  height?: {
    imperial: string;
    metric: string;
  };
  image?: {
    id: string;
    width: number;
    height: number;
    url: string;
  };
}
