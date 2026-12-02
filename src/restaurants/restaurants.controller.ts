import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { DishesService } from '../dishes/dishes.service';
import { OrdersService } from '../orders/orders.service';
import { FindDishesQuery } from '../dishes/dto/find-dishes.query';
import { FindOrdersQuery } from '../orders/dto/find-orders.query';
import { FindRestaurantsQuery } from './dto/find-restaurants.query';
import { RestaurantsService } from './restaurants.service';

@Controller('restaurants')
export class RestaurantsController {
  constructor(
    private readonly restaurants: RestaurantsService,
    private readonly dishes: DishesService,
    private readonly orders: OrdersService,
  ) {}

  @Get()
  findAll(@Query() query: FindRestaurantsQuery) {
    return this.restaurants.findAll(query);
  }

  @Get('open')
  findOpen() {
    return this.restaurants.findOpen();
  }

  @Get(':id/dishes')
  findDishes(
    @Param('id', ParseIntPipe) id: number,
    @Query() query: FindDishesQuery,
  ) {
    this.restaurants.findOne(id);
    return this.dishes.findByRestaurant(id, query);
  }

  @Get(':id/orders')
  findOrders(
    @Param('id', ParseIntPipe) id: number,
    @Query() query: FindOrdersQuery,
  ) {
    this.restaurants.findOne(id);
    return this.orders.findByRestaurant(id, query);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.restaurants.findOne(id);
  }
}
