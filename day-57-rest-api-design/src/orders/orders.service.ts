import { Injectable, NotFoundException } from '@nestjs/common';
import { makePage, applySort } from '../common/types';
import { CreateOrderDto } from './create-order.dto';
import { Order } from './order';
import { orders } from './orders.data';
import { OrdersQueryDto } from './orders-query.dto';
import { UpdateStatusDto } from './update-status.dto';

@Injectable()
export class OrdersService {
  private rows: Order[] = [...orders];
  private nextId = 15;

  findAll(query: OrdersQueryDto) {
    let result = [...this.rows];
    if (query.status?.length) {
      result = result.filter((order) => query.status!.includes(order.status));
    }
    if (query.area) {
      result = result.filter((order) => order.area === query.area);
    }
    if (query.q) {
      const search = query.q.toLowerCase();
      result = result.filter((order) => order.customer.toLowerCase().includes(search));
    }
    const sorted = applySort(result as unknown as Array<Record<string, unknown>>, query.sort) as unknown as Order[];
    return makePage(sorted, query.limit, query.offset);
  }

  findOne(id: number): Order {
    const order = this.rows.find((row) => row.id === id);
    if (!order) throw new NotFoundException(`Order ${id} was not found`);
    return order;
  }

  findByRestaurant(restaurantId: number) {
    return makePage(this.rows.filter((order) => order.restaurantId === restaurantId));
  }

  create(input: CreateOrderDto): Order {
    const order: Order = {
      id: this.nextId++,
      customer: input.customer,
      area: input.area as Order['area'],
      restaurantId: input.restaurantId,
      status: 'PENDING',
      totalSantim: input.totalSantim,
    };
    this.rows.push(order);
    return order;
  }

  updateStatus(id: number, input: UpdateStatusDto): Order {
    const order = this.findOne(id);
    order.status = input.status as Order['status'];
    return order;
  }

  remove(id: number): void {
    // DELETE is idempotent: an already-absent order is still in the desired state.
    this.rows = this.rows.filter((order) => order.id !== id);
  }
}
