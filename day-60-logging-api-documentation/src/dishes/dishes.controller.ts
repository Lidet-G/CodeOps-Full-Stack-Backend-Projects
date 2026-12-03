import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { ApiBadRequestResponse, ApiNotFoundResponse, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { ErrorResponseDto } from '../dto/common-response.dto';
import { DishDto } from './dishes.dto';
import { DishesService } from './dishes.service';

@ApiTags('dishes')
@Controller('dishes')
export class DishesController {
  constructor(private readonly dishesService: DishesService) {}

  @Get()
  @ApiOperation({ summary: 'List all dishes available to order' })
  @ApiOkResponse({ type: DishDto, isArray: true })
  findAll() {
    return this.dishesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get one dish by id' })
  @ApiOkResponse({ type: DishDto })
  @ApiBadRequestResponse({ description: 'The id must be an integer' })
  @ApiNotFoundResponse({ description: 'No dish has this id', type: ErrorResponseDto })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.dishesService.findOne(id);
  }
}
