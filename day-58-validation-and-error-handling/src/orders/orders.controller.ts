import {
  Body, Controller, Delete, Get, HttpCode, HttpStatus, Param,
  ParseIntPipe, Patch, Post, Query, Res,
} from '@nestjs/common';
import { CreateOrderDto } from './create-order.dto';
import { OrdersQueryDto } from './orders-query.dto';
import { OrdersService } from './orders.service';
import { UpdateStatusDto } from './update-status.dto';

@Controller({ path: 'orders', version: '1' })
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  findAll(@Query() query: OrdersQueryDto) {
    return this.ordersService.findAll(query);
  }

  @Post()
  create(
    @Body() body: CreateOrderDto,
    @Res({ passthrough: true }) response: { setHeader: (name: string, value: string) => void },
  ) {
    const order = this.ordersService.create(body);
    response.setHeader('Location', `/api/v1/orders/${order.id}`);
    return order;
  }

  // Used by the exercise to prove that unexpected errors become a safe 500.
  @Get('boom')
  triggerTestError(): never {
    throw new TypeError('This detail must only appear in the server log');
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.ordersService.findOne(id);
  }

  @Patch(':id/status')
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateStatusDto,
  ) {
    return this.ordersService.updateStatus(id, body);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.ordersService.remove(id);
  }
}
