import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { Public } from '../auth/public.decorator';
import { RestaurantsService } from './restaurants.service';

@ApiTags('restaurants')
@Controller('restaurants')
@Public()
export class RestaurantsController {
  constructor(private readonly restaurants: RestaurantsService) {}

  @Get()
  @ApiOperation({ summary: 'List restaurants without requiring a token' })
  findAll() { return this.restaurants.findAll(); }

  @Get(':id')
  @ApiOperation({ summary: 'Get one public restaurant by ID' })
  findOne(@Param('id', ParseIntPipe) id: number) { return this.restaurants.findOne(id); }
}
