import { Order } from './order.types';

export const ORDER_REPOSITORY = 'ORDER_REPOSITORY';

export interface OrderRepository {
  all(): Order[];
  byId(id: number): Order | undefined;
  save(order: Order): Order;
  remove(id: number): void;
}
