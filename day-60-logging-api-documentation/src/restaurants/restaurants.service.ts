import { Injectable, NotFoundException } from '@nestjs/common';
import { PinoLogger } from 'nestjs-pino';
import { RestaurantDto } from './restaurants.dto';

@Injectable()
export class RestaurantsService {
  private readonly restaurants: RestaurantDto[] = [
    { id: 1, name: 'Bole Kitchen', area: 'Bole', isOpen: true },
    { id: 2, name: 'Piassa Traditional Food', area: 'Piassa', isOpen: true },
    { id: 3, name: 'Kazanchis Cafe', area: 'Kazanchis', isOpen: false }
  ];

  constructor(private readonly logger: PinoLogger) {
    this.logger.setContext(RestaurantsService.name);
  }

  findAll() {
    this.logger.debug({ count: this.restaurants.length }, 'restaurants listed');
    return this.restaurants;
  }

  isOpen(id: number) {
    return this.findOne(id).isOpen;
  }

  findOne(id: number) {
    const restaurant = this.restaurants.find((item) => item.id === id);
    if (!restaurant) throw new NotFoundException(`Restaurant ${id} was not found`);
    return restaurant;
  }
}
