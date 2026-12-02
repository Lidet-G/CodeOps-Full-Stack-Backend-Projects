import { Area, OrderStatus } from '../common/types';

export interface Order {
  id: number;
  customer: string;
  area: Area;
  restaurantId: number;
  status: OrderStatus;
  totalSantim: number;
}
