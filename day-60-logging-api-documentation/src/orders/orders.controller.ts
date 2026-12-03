import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags
} from '@nestjs/swagger';
import { ErrorResponseDto } from '../dto/common-response.dto';
import { CreateOrderDto, OrderDto, ReceiptDto, UpdateOrderStatusDto } from './orders.dto';
import { OrdersService } from './orders.service';

@ApiTags('orders')
@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  @ApiOperation({ summary: 'List all orders, newest first' })
  @ApiOkResponse({ type: OrderDto, isArray: true })
  findAll() {
    return this.ordersService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get one order by id' })
  @ApiOkResponse({ type: OrderDto })
  @ApiBadRequestResponse({ description: 'The id must be an integer' })
  @ApiNotFoundResponse({ description: 'No order has this id', type: ErrorResponseDto })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.ordersService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Place a food order' })
  @ApiCreatedResponse({ description: 'Order created; totalSantim is calculated from dish lines', type: OrderDto })
  @ApiBadRequestResponse({ description: 'Customer, area, phone or order lines are invalid', type: ErrorResponseDto })
  @ApiNotFoundResponse({ description: 'A dish id in the order does not exist', type: ErrorResponseDto })
  @ApiConflictResponse({ description: 'The selected restaurant cannot accept the order', type: ErrorResponseDto })
  create(@Body() dto: CreateOrderDto) {
    return this.ordersService.create(dto);
  }

  @Patch(':id/status')
  @ApiOperation({ summary: 'Change the status of an existing order' })
  @ApiOkResponse({ type: OrderDto })
  @ApiBadRequestResponse({ description: 'Status is not supported', type: ErrorResponseDto })
  @ApiNotFoundResponse({ description: 'No order has this id', type: ErrorResponseDto })
  updateStatus(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateOrderStatusDto) {
    return this.ordersService.updateStatus(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete an order by id' })
  @ApiNoContentResponse({ description: 'Order deleted' })
  @ApiBadRequestResponse({ description: 'The id must be an integer' })
  @ApiNotFoundResponse({ description: 'No order has this id', type: ErrorResponseDto })
  remove(@Param('id', ParseIntPipe) id: number) {
    this.ordersService.remove(id);
  }

  @Get(':id/receipt')
  @ApiOperation({ summary: 'Get the payment receipt summary for an order' })
  @ApiOkResponse({ type: ReceiptDto })
  @ApiBadRequestResponse({ description: 'The id must be an integer' })
  @ApiNotFoundResponse({ description: 'No order has this id', type: ErrorResponseDto })
  getReceipt(@Param('id', ParseIntPipe) id: number) {
    return this.ordersService.getReceipt(id);
  }

  @Post(':id/cancel')
  @ApiOperation({ summary: 'Cancel an existing order' })
  @ApiOkResponse({ type: OrderDto })
  @ApiBadRequestResponse({ description: 'The id must be an integer' })
  @ApiNotFoundResponse({ description: 'No order has this id', type: ErrorResponseDto })
  cancel(@Param('id', ParseIntPipe) id: number) {
    return this.ordersService.cancel(id);
  }
}
