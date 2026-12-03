import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class OrdersService {
  private readonly orders = [
    { id: 1001, customer: 'Demo Customer', item: 'Kitfo', quantity: 2, totalSantim: 90000 },
    { id: 1002, customer: 'Demo Customer', item: 'Shiro', quantity: 1, totalSantim: 25000 },
  ];

  findAll() { return this.orders; }
  findOne(id: number) {
    const order = this.orders.find((item) => item.id === id);
    if (!order) throw new NotFoundException('Order not found');
    return order;
  }
}
