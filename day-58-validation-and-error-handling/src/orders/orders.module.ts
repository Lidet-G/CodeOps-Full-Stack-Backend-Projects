import { Module } from '@nestjs/common';
import { DishesModule } from '../dishes/dishes.module';
import { RestaurantsModule } from '../restaurants/restaurants.module';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';
import { ScheduledNeedsTime } from './scheduled-needs-time.validator';

@Module({
  imports: [RestaurantsModule, DishesModule],
  controllers: [OrdersController],
  providers: [OrdersService, ScheduledNeedsTime],
  exports: [OrdersService],
})
export class OrdersModule {}
