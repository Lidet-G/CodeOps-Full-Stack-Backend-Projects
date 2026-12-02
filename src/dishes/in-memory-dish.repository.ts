import { Injectable } from '@nestjs/common';
import { DISHES } from './dishes.seed';
import { DishRepository } from './dish.repository';
import { Dish } from './dish.types';

@Injectable()
export class InMemoryDishRepository implements DishRepository {
  private readonly rows = new Map<number, Dish>(
    DISHES.map((dish) => [dish.id, { ...dish }]),
  );

  all(): Dish[] {
    return [...this.rows.values()];
  }

  byId(id: number): Dish | undefined {
    return this.rows.get(id);
  }
}
