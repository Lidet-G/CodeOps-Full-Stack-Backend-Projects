import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { DishesQueryDto } from './dishes-query.dto';
import { DishesService } from './dishes.service';

@Controller({ path: 'dishes', version: '1' })
export class DishesController {
  constructor(private readonly dishesService: DishesService) {}

  @Get()
  findAll(@Query() query: DishesQueryDto) {
    return this.dishesService.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.dishesService.findOne(id);
  }
}
