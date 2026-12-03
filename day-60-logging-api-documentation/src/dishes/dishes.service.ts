import { Injectable, NotFoundException } from '@nestjs/common';
import { DishDto } from './dishes.dto';

@Injectable()
export class DishesService {
  private readonly dishes: DishDto[] = [
    { id: 1, name: 'Kitfo', priceSantim: 45000, restaurantId: 1 },
    { id: 2, name: 'Shiro', priceSantim: 25000, restaurantId: 1 },
    { id: 3, name: 'Doro Wot', priceSantim: 50000, restaurantId: 2 },
    { id: 4, name: 'Tibs', priceSantim: 40000, restaurantId: 2 },
    { id: 5, name: 'Special Doro Wot', priceSantim: 52000, restaurantId: 3 }
  ];

  findAll() {
    return this.dishes;
  }

  findOne(id: number) {
    const dish = this.dishes.find((item) => item.id === id);
    if (!dish) throw new NotFoundException(`Dish ${id} was not found`);
    return dish;
  }
}
