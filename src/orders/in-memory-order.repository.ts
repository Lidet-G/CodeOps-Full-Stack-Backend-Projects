import { Injectable } from '@nestjs/common';
import { ORDERS } from './orders.seed';
import { OrderRepository } from './order.repository';
import { Order } from './order.types';

@Injectable()
export class InMemoryOrderRepository implements OrderRepository {
  private readonly rows = new Map<number, Order>(
    ORDERS.map((order) => [order.id, { ...order }]),
  );

  all(): Order[] {
    return [...this.rows.values()];
  }

  byId(id: number): Order | undefined {
    return this.rows.get(id);
  }

  save(order: Order): Order {
    this.rows.set(order.id, order);
    return order;
  }

  remove(id: number): void {
    this.rows.delete(id);
  }
}
