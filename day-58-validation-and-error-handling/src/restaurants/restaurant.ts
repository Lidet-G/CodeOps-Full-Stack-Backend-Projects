import { Area } from '../common/types';

export interface Restaurant {
  id: number;
  name: string;
  area: Area;
  isOpen: boolean;
}
