import { Injectable, NotFoundException } from '@nestjs/common';
import { PinoLogger } from 'nestjs-pino';
import { CreateOrderDto, OrderDto, ReceiptDto, UpdateOrderStatusDto } from './orders.dto';
import { DishesService } from '../dishes/dishes.service';
import { RestaurantsService } from '../restaurants/restaurants.service';
import { ConflictException } from '@nestjs/common';

@Injectable()
export class OrdersService {
  private readonly orders: OrderDto[] = [];
  private nextId = 1001;

  constructor(
    private readonly logger: PinoLogger,
    private readonly dishesService: DishesService,
    private readonly restaurantsService: RestaurantsService
  ) {
    this.logger.setContext(OrdersService.name);
  }

  findAll() {
    this.logger.debug({ count: this.orders.length }, 'orders listed');
    return this.orders;
  }

  findOne(id: number) {
    const order = this.orders.find((item) => item.id === id);
    if (!order) throw new NotFoundException(`Order ${id} was not found`);
    return order;
  }

  create(dto: CreateOrderDto): OrderDto {
    const lines = dto.lines.map((line) => {
      const dish = this.dishesService.findOne(line.dishId);
      if (!this.restaurantsService.isOpen(dish.restaurantId)) {
        throw new ConflictException(`Restaurant ${dish.restaurantId} is closed`);
      }
      return {
        dishId: dish.id,
        dishName: dish.name,
        quantity: line.quantity,
        unitPriceSantim: dish.priceSantim
      };
    });
    const totalSantim = lines.reduce((sum, line) => sum + line.unitPriceSantim * line.quantity, 0);
    const order: OrderDto = {
      id: this.nextId++,
      customer: dto.customer,
      area: dto.area,
      status: 'pending',
      totalSantim,
      lines,
      createdAt: new Date().toISOString()
    };

    this.orders.push(order);
    // Pino's central redaction rules remove this phone field before output.
    this.logger.info({ orderId: order.id, area: dto.area, phone: dto.phone }, 'order created');
    return order;
  }

  updateStatus(id: number, dto: UpdateOrderStatusDto) {
    const order = this.findOne(id);
    order.status = dto.status;
    this.logger.info({ orderId: id, status: dto.status }, 'order status updated');
    return order;
  }

  remove(id: number) {
    const index = this.orders.findIndex((item) => item.id === id);
    if (index === -1) throw new NotFoundException(`Order ${id} was not found`);
    this.orders.splice(index, 1);
    this.logger.warn({ orderId: id }, 'order removed');
    return { message: `Order ${id} deleted successfully` };
  }

  getReceipt(id: number): ReceiptDto {
    const order = this.findOne(id);
    return { orderId: order.id, totalSantim: order.totalSantim, currency: 'ETB' };
  }

  cancel(id: number) {
    const order = this.findOne(id);
    order.status = 'cancelled';
    this.logger.warn({ orderId: id }, 'order cancelled');
    return order;
  }
}
