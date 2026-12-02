import { Injectable } from '@nestjs/common';
import { RESTAURANTS } from './restaurants.seed';
import { Restaurant } from './restaurant.types';
import { RestaurantRepository } from './restaurant.repository';

@Injectable()
export class InMemoryRestaurantRepository implements RestaurantRepository {
  private readonly rows = new Map<number, Restaurant>(
    RESTAURANTS.map((restaurant) => [restaurant.id, { ...restaurant }]),
  );

  all(): Restaurant[] {
    return [...this.rows.values()];
  }

  byId(id: number): Restaurant | undefined {
    return this.rows.get(id);
  }

  save(restaurant: Restaurant): Restaurant {
    this.rows.set(restaurant.id, restaurant);
    return restaurant;
  }
}
