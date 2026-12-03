import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { ApiBadRequestResponse, ApiNotFoundResponse, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ErrorResponseDto } from '../dto/common-response.dto';
import { RestaurantDto } from './restaurants.dto';
import { RestaurantsService } from './restaurants.service';

@ApiTags('restaurants')
@Controller('restaurants')
export class RestaurantsController {
  constructor(private readonly restaurantsService: RestaurantsService) {}

  @Get()
  @ApiOperation({ summary: 'List all restaurants' })
  @ApiOkResponse({ type: RestaurantDto, isArray: true })
  findAll() {
    return this.restaurantsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get one restaurant by id' })
  @ApiOkResponse({ type: RestaurantDto })
  @ApiBadRequestResponse({ description: 'The id must be an integer' })
  @ApiNotFoundResponse({ description: 'No restaurant has this id', type: ErrorResponseDto })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.restaurantsService.findOne(id);
  }
}
