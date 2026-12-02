import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { makePage } from '../common/paging';
import { FindDishesQuery } from './dto/find-dishes.query';
import { DISH_REPOSITORY, DishRepository } from './dish.repository';
import { Dish } from './dish.types';

@Injectable()
export class DishesService {
  constructor(
    @Inject(DISH_REPOSITORY)
    private readonly repo: DishRepository,
  ) {}

  findAll(query: FindDishesQuery) {
    let rows = this.repo.all();

    if (query.restaurantId !== undefined) {
      rows = rows.filter((dish) => dish.restaurantId === query.restaurantId);
    }

    if (query.sort === 'name') {
      rows = [...rows].sort((a, b) => a.name.localeCompare(b.name));
    } else {
      rows = [...rows].sort((a, b) => a.priceSantim - b.priceSantim);
    }

    return makePage(rows, query.limit, query.offset);
  }

  findByRestaurant(restaurantId: number, query: FindDishesQuery) {
    return this.findAll({ ...query, restaurantId });
  }

  findOne(id: number): Dish {
    const dish = this.repo.byId(id);

    if (!dish) {
      throw new NotFoundException(`Dish ${id} was not found`);
    }

    return dish;
  }
}
