import { Module } from '@nestjs/common';
import { RestaurantsModule } from './restaurants/restaurants.module';
import { DishesModule } from './dishes/dishes.module';
import { OrdersModule } from './orders/orders.module';
import { NestedModule } from './nested/nested.module';

@Module({
  imports: [RestaurantsModule, DishesModule, OrdersModule, NestedModule],
})
export class AppModule {}
