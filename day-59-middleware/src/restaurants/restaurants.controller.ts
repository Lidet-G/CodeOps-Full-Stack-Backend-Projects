import { Controller, Get, Query } from '@nestjs/common';
import { Area, ParseAreaPipe } from '../common/pipes/parse-area.pipe';

@Controller('restaurants')
export class RestaurantsController {
  private readonly restaurants = [
    { id: 1, name: 'Bole Family Restaurant', area: 'Bole' },
    { id: 2, name: 'Kazanchis Cafe', area: 'Kazanchis' },
    { id: 3, name: 'Piassa Kitchen', area: 'Piassa' },
  ];

  @Get()
  findAll(@Query('area', ParseAreaPipe) area?: Area) {
    if (!area) return this.restaurants;
    return this.restaurants.filter((restaurant) => restaurant.area === area);
  }
}
