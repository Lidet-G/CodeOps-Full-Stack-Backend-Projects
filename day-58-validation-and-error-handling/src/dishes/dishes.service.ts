import { Injectable, NotFoundException } from '@nestjs/common';
import { applySort, applySparseFields, makePage } from '../common/types';
import { Dish } from './dish';
import { dishes } from './dishes.data';
import { DishesQueryDto } from './dishes-query.dto';

@Injectable()
export class DishesService {
  private rows: Dish[] = [...dishes];

  findAll(query: DishesQueryDto) {
    let result = [...this.rows];
    if (query.restaurantId !== undefined) {
      result = result.filter((dish) => dish.restaurantId === query.restaurantId);
    }
    if (query.q) {
      const search = query.q.toLowerCase();
      result = result.filter((dish) => dish.name.toLowerCase().includes(search));
    }
    const sorted = applySort(
      result as unknown as Array<Record<string, unknown>>,
      query.sort,
    ) as unknown as Dish[];
    const page = makePage(sorted, query.limit, query.offset);
    return {
      ...page,
      items: applySparseFields(page.items, query.fields),
    };
  }

  findByRestaurant(restaurantId: number) {
    return makePage(this.rows.filter((dish) => dish.restaurantId === restaurantId));
  }


  // Used by OrdersService to check menu ownership before saving an order.
  findForOrder(id: number): Dish | undefined {
    return this.rows.find((row) => row.id === id);
  }

  findOne(id: number): Dish {
    const dish = this.rows.find((row) => row.id === id);
    if (!dish) throw new NotFoundException(`Dish ${id} was not found`);
    return dish;
  }
}
