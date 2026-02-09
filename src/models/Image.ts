import { Breed } from './Breed';

export interface Image {
  id: string;
  url: string;
  width: number;
  height: number;
  breeds?: Breed[];
}
