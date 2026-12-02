import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { makePage } from '../common/paging';
import { FindOrdersQuery } from './dto/find-orders.query';
import { ORDER_REPOSITORY, OrderRepository } from './order.repository';
import { Order, OrderStatus } from './order.types';

@Injectable()
export class OrdersService {
  constructor(
    @Inject(ORDER_REPOSITORY)
    private readonly repo: OrderRepository,
  ) {}

  findAll(query: FindOrdersQuery) {
    let rows = this.repo.all();

    if (query.status) {
      rows = rows.filter((order) => order.status === query.status);
    }

    if (query.area) {
      rows = rows.filter((order) => order.area === query.area);
    }

    rows = [...rows].sort((a, b) =>
      a[query.sort].localeCompare(b[query.sort]),
    );

    return makePage(rows, query.limit, query.offset);
  }

  findPending(query: FindOrdersQuery) {
    return this.findAll({ ...query, status: 'PENDING' });
  }

  findByRestaurant(restaurantId: number, query: FindOrdersQuery) {
    const rows = this.repo
      .all()
      .filter((order) => order.restaurantId === restaurantId);

    let filtered = rows;

    if (query.status) {
      filtered = filtered.filter((order) => order.status === query.status);
    }

    if (query.area) {
      filtered = filtered.filter((order) => order.area === query.area);
    }

    filtered = [...filtered].sort((a, b) =>
      a[query.sort].localeCompare(b[query.sort]),
    );

    return makePage(filtered, query.limit, query.offset);
  }

  findOne(id: number): Order {
    const order = this.repo.byId(id);

    if (!order) {
      throw new NotFoundException(`Order ${id} was not found`);
    }

    return order;
  }

  updateStatus(id: number, status: OrderStatus): Order {
    const order = this.findOne(id);
    const updated: Order = { ...order, status };
    return this.repo.save(updated);
  }

  cancel(id: number): void {
    this.findOne(id);
    this.repo.remove(id);
  }
}
