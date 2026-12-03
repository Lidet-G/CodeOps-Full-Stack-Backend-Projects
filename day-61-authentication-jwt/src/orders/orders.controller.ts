import { Controller, Get, Param, ParseIntPipe, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Request } from 'express';
import { Roles } from '../common/decorators/roles.decorator';
import { RolesGuard } from '../common/guards/roles.guard';
import { OrdersService } from './orders.service';

interface UserRequest extends Request { user: { id: number; email: string; roles: string[] }; }

@ApiTags('orders')
@ApiBearerAuth()
@Controller('orders')
export class OrdersController {
  constructor(private readonly orders: OrdersService) {}

  @Get()
  @ApiOperation({ summary: 'List orders (requires a valid access token)' })
  findAll(@Req() req: UserRequest) {
    return { requestedBy: req.user, orders: this.orders.findAll() };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get an order by ID (requires a valid access token)' })
  findOne(@Param('id', ParseIntPipe) id: number, @Req() req: UserRequest) {
    return { requestedBy: req.user, order: this.orders.findOne(id) };
  }

  @Get('staff/summary')
  @UseGuards(RolesGuard)
  @Roles('staff')
  @ApiOperation({ summary: 'View the staff-only order summary' })
  staffSummary() { return { message: 'Staff access granted', totalOrders: this.orders.findAll().length }; }
}
