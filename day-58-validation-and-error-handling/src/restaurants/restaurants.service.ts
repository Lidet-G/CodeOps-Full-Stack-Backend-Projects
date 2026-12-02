import { Injectable, NotFoundException } from '@nestjs/common';
import { makePage, applySparseFields, applySort } from '../common/types';
import { CreateRestaurantDto } from './create-restaurant.dto';
import { Restaurant } from './restaurant';
import { restaurants } from './restaurants.data';
import { RestaurantsQueryDto } from './restaurants-query.dto';

@Injectable()
export class RestaurantsService {
  private rows: Restaurant[] = [...restaurants];
  private nextId = 6;

  findAll(query: RestaurantsQueryDto) {
    let result = [...this.rows];

    if (query.isOpen !== undefined) {
      result = result.filter((restaurant) => restaurant.isOpen === query.isOpen);
    }
    if (query.area) {
      result = result.filter((restaurant) => restaurant.area === query.area);
    }
    if (query.q) {
      const search = query.q.toLowerCase();
      result = result.filter((restaurant) => restaurant.name.toLowerCase().includes(search));
    }

    const sorted = applySort(result as unknown as Array<Record<string, unknown>>, query.sort) as unknown as Restaurant[];
    const page = makePage(sorted, query.limit, query.offset);
    return {
      ...page,
      items: applySparseFields(page.items, query.fields),
    };
  }


  // Used by OrdersService so domain errors can be translated by the global filter.
  findForOrder(id: number): Restaurant | undefined {
    return this.rows.find((row) => row.id === id);
  }

  findOne(id: number): Restaurant {
    const restaurant = this.rows.find((row) => row.id === id);
    if (!restaurant) throw new NotFoundException(`Restaurant ${id} was not found`);
    return restaurant;
  }

  create(input: CreateRestaurantDto): Restaurant {
    const restaurant: Restaurant = {
      id: this.nextId++,
      name: input.name,
      area: input.area as Restaurant['area'],
      isOpen: input.isOpen ?? true,
    };
    this.rows.push(restaurant);
    return restaurant;
  }
}
