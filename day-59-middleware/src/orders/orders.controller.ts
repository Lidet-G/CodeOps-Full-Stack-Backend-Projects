import { Controller, Delete, Get, HttpCode, NotFoundException, Param, ParseIntPipe } from '@nestjs/common';
import { ApiKeyRequired } from '../common/decorators/api-key-required.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { SlowService } from './slow.service';

@Controller('orders')
export class OrdersController {
  constructor(private readonly slowService: SlowService) {}

  @Get()
  findAll() {
    return [{ id: 1, status: 'PENDING' }, { id: 2, status: 'PREPARING' }];
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    if (id !== 1 && id !== 2) throw new NotFoundException('Order not found');
    return { id, status: 'PENDING' };
  }

  @Delete(':id')
  @ApiKeyRequired()
  @Roles('staff')
  @HttpCode(204)
  cancel(@Param('id', ParseIntPipe) _id: number): void {
    // The route returns 204 after the staff guard allows the request.
  }

  @Get('slow/test')
  slowTest() {
    return this.slowService.waitFor(1000);
  }

  @Get('slow/six-seconds')
  slowSixSeconds() {
    return this.slowService.waitFor(6000);
  }
}
