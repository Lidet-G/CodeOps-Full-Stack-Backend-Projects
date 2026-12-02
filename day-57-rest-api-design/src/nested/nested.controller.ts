import { Controller, Get, NotFoundException, Param, ParseIntPipe } from '@nestjs/common';
import { DishesService } from '../dishes/dishes.service';
import { OrdersService } from '../orders/orders.service';
import { RestaurantsService } from '../restaurants/restaurants.service';

@Controller({ path: 'restaurants', version: '1' })
export class RestaurantNestedController {
  constructor(
    private readonly restaurantsService: RestaurantsService,
    private readonly dishesService: DishesService,
    private readonly ordersService: OrdersService,
  ) {}

  @Get(':id/dishes')
  findDishes(@Param('id', ParseIntPipe) id: number) {
    this.restaurantsService.findOne(id);
    return this.dishesService.findByRestaurant(id);
  }

  @Get(':id/orders')
  findOrders(@Param('id', ParseIntPipe) id: number) {
    this.restaurantsService.findOne(id);
    return this.ordersService.findByRestaurant(id);
  }
}
