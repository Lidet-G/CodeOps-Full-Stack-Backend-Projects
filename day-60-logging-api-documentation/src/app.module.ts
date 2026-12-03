import { Module } from '@nestjs/common';
import { LoggerModule } from 'nestjs-pino';
import { loggerConfig } from './common/logger.config';
import { RestaurantsController } from './restaurants/restaurants.controller';
import { RestaurantsService } from './restaurants/restaurants.service';
import { DishesController } from './dishes/dishes.controller';
import { DishesService } from './dishes/dishes.service';
import { OrdersController } from './orders/orders.controller';
import { OrdersService } from './orders/orders.service';
import { HealthController } from './health/health.controller';

@Module({
  imports: [LoggerModule.forRoot(loggerConfig)],
  controllers: [RestaurantsController, DishesController, OrdersController, HealthController],
  providers: [RestaurantsService, DishesService, OrdersService]
})
export class AppModule {}
