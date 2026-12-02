import { Module } from '@nestjs/common';
import { DishesModule } from '../dishes/dishes.module';
import { OrdersModule } from '../orders/orders.module';
import { RestaurantsModule } from '../restaurants/restaurants.module';
import { RestaurantNestedController } from './nested.controller';

@Module({
  imports: [RestaurantsModule, DishesModule, OrdersModule],
  controllers: [RestaurantNestedController],
})
export class NestedModule {}
