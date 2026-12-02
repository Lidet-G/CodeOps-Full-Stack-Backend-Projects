import { Injectable } from '@nestjs/common';
import { applySort, makePage, OrderStatus } from '../common/types';
import {
  DishNotFoundError,
  DishNotOnMenuError,
  InvalidTransitionError,
  OrderNotFoundError,
  RestaurantClosedError,
  RestaurantNotFoundError,
} from '../common/errors/domain-errors';
import { DishesService } from '../dishes/dishes.service';
import { RestaurantsService } from '../restaurants/restaurants.service';
import { CreateOrderDto } from './create-order.dto';
import { Order } from './order';
import { orders } from './orders.data';
import { OrdersQueryDto } from './orders-query.dto';
import { UpdateStatusDto } from './update-status.dto';

const ALLOWED: Record<OrderStatus, readonly OrderStatus[]> = {
  [OrderStatus.PENDING]: [OrderStatus.PREPARING, OrderStatus.CANCELLED],
  [OrderStatus.PREPARING]: [OrderStatus.ON_THE_WAY, OrderStatus.CANCELLED],
  [OrderStatus.ON_THE_WAY]: [OrderStatus.DELIVERED],
  [OrderStatus.DELIVERED]: [],
  [OrderStatus.CANCELLED]: [],
};

@Injectable()
export class OrdersService {
  private rows: Order[] = [...orders];
  private nextId = 9;

  constructor(
    private readonly restaurantsService: RestaurantsService,
    private readonly dishesService: DishesService,
  ) {}

  findAll(query: OrdersQueryDto) {
    let result = [...this.rows];
    if (query.status?.length) {
      result = result.filter((order) => query.status!.includes(order.status));
    }
    if (query.area) result = result.filter((order) => order.area === query.area);
    if (query.q) {
      const search = query.q.toLowerCase();
      result = result.filter((order) => order.customer.toLowerCase().includes(search));
    }
    const sorted = applySort(
      result as unknown as Array<Record<string, unknown>>,
      query.sort,
    ) as unknown as Order[];
    return makePage(sorted, query.limit, query.offset);
  }

  findOne(id: number): Order {
    const order = this.rows.find((row) => row.id === id);
    if (!order) throw new OrderNotFoundError(`Order ${id} not found`);
    return order;
  }

  findByRestaurant(restaurantId: number) {
    return makePage(this.rows.filter((order) => order.restaurantId === restaurantId));
  }

  create(input: CreateOrderDto): Order {
    // 1. Check that the restaurant exists.
    const restaurant = this.restaurantsService.findForOrder(input.restaurantId);
    if (!restaurant) {
      throw new RestaurantNotFoundError(`Restaurant ${input.restaurantId} not found`);
    }

    // 2. Check the restaurant's current state.
    if (!restaurant.isOpen) {
      throw new RestaurantClosedError(`Restaurant ${restaurant.id} is closed`);
    }

    // 3. Check that every selected dish belongs to this restaurant.
    const lines = input.lines.map((line) => {
      const dish = this.dishesService.findForOrder(line.dishId);
      if (!dish) throw new DishNotFoundError(`Dish ${line.dishId} not found`);
      if (dish.restaurantId !== restaurant.id) {
        throw new DishNotOnMenuError(
          `Dish ${dish.id} is not on restaurant ${restaurant.id}'s menu`,
        );
      }
      return { dishId: dish.id, quantity: line.quantity, priceSantim: dish.priceSantim };
    });

    // 4. Calculate the total on the server. The client never sends totalSantim.
    const totalSantim = lines.reduce(
      (total, line) => total + line.priceSantim * line.quantity,
      0,
    );

    const order: Order = {
      id: this.nextId++,
      customer: input.customer,
      phone: input.phone,
      area: input.area as Order['area'],
      restaurantId: restaurant.id,
      lines: lines.map(({ dishId, quantity }) => ({ dishId, quantity })),
      isScheduled: input.isScheduled,
      ...(input.scheduledFor ? { scheduledFor: input.scheduledFor.toISOString() } : {}),
      status: OrderStatus.PENDING,
      totalSantim,
    };
    this.rows.push(order);
    return order;
  }

  updateStatus(id: number, input: UpdateStatusDto): Order {
    const order = this.findOne(id);
    const allowedNextStatuses = ALLOWED[order.status];
    if (!allowedNextStatuses.includes(input.status)) {
      throw new InvalidTransitionError(
        `Order cannot move from ${order.status} to ${input.status}`,
      );
    }
    order.status = input.status;
    return order;
  }

  remove(id: number): void {
    this.rows = this.rows.filter((order) => order.id !== id);
  }
}
