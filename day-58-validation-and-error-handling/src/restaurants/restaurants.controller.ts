import {
  Body, Controller, Get, Param, ParseIntPipe, Post, Query, Res,
} from '@nestjs/common';
import { RestaurantsQueryDto } from './restaurants-query.dto';
import { RestaurantsService } from './restaurants.service';
import { CreateRestaurantDto } from './create-restaurant.dto';

@Controller({ path: 'restaurants', version: '1' })
export class RestaurantsController {
  constructor(private readonly restaurantsService: RestaurantsService) {}

  @Get()
  findAll(@Query() query: RestaurantsQueryDto) {
    return this.restaurantsService.findAll(query);
  }

  @Post()
  create(
    @Body() body: CreateRestaurantDto,
    @Res({ passthrough: true }) response: { setHeader: (name: string, value: string) => void },
  ) {
    const restaurant = this.restaurantsService.create(body);
    response.setHeader('Location', `/api/v1/restaurants/${restaurant.id}`);
    return restaurant;
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.restaurantsService.findOne(id);
  }
}
