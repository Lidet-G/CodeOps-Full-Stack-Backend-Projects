import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { FindDishesQuery } from './dto/find-dishes.query';
import { DishesService } from './dishes.service';

@Controller('dishes')
export class DishesController {
  constructor(private readonly dishes: DishesService) {}

  @Get()
  findAll(@Query() query: FindDishesQuery) {
    return this.dishes.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.dishes.findOne(id);
  }
}
