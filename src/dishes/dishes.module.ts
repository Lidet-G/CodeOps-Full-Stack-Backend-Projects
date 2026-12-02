import { Module } from '@nestjs/common';
import { DishesController } from './dishes.controller';
import { DishesService } from './dishes.service';
import { InMemoryDishRepository } from './in-memory-dish.repository';
import { DISH_REPOSITORY } from './dish.repository';

@Module({
  controllers: [DishesController],
  providers: [
    DishesService,
    {
      provide: DISH_REPOSITORY,
      useClass: InMemoryDishRepository,
    },
  ],
  exports: [DishesService],
})
export class DishesModule {}
