import { Area, OrderStatus } from '../common/types';

export interface OrderLine {
  dishId: number;
  quantity: number;
}

export interface Order {
  id: number;
  customer: string;
  phone: string;
  area: Area;
  restaurantId: number;
  lines: OrderLine[];
  isScheduled: boolean;
  scheduledFor?: string;
  status: OrderStatus;
  totalSantim: number;
}
