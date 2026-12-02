import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { makePage } from '../common/paging';
import { FindRestaurantsQuery } from './dto/find-restaurants.query';
import {
  RESTAURANT_REPOSITORY,
  RestaurantRepository,
} from './restaurant.repository';
import { Restaurant } from './restaurant.types';

@Injectable()
export class RestaurantsService {
  constructor(
    @Inject(RESTAURANT_REPOSITORY)
    private readonly repo: RestaurantRepository,
  ) {}

  findAll(query: FindRestaurantsQuery) {
    let rows = this.repo.all();

    if (query.area) {
      rows = rows.filter((restaurant) => restaurant.area === query.area);
    }

    if (query.isOpen !== undefined) {
      rows = rows.filter((restaurant) => restaurant.isOpen === query.isOpen);
    }

    rows = [...rows].sort((a, b) =>
      a[query.sort].localeCompare(b[query.sort]),
    );

    return makePage(rows, query.limit, query.offset);
  }

  findOpen() {
    const rows = this.repo.all().filter((restaurant) => restaurant.isOpen);
    rows.sort((a, b) => a.name.localeCompare(b.name));
    return makePage(rows, 20, 0);
  }

  findOne(id: number): Restaurant {
    const restaurant = this.repo.byId(id);

    if (!restaurant) {
      throw new NotFoundException(`Restaurant ${id} was not found`);
    }

    return restaurant;
  }
}
