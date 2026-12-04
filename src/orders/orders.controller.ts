import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Request } from 'express';
import { User } from '../users/user.interface';
import { Roles } from '../common/decorators/roles.decorator';
import { RolesGuard } from '../common/guards/roles.guard';
import { OrderPolicyGuard } from './order-policy.guard';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './create-order.dto';
import { UpdateStatusDto } from './update-status.dto';
import { CheckPolicy } from './check-policy.decorator';
interface UserRequest extends Request { user:User; order?:any; }
@ApiTags('orders') @ApiBearerAuth() @Controller('orders')
export class OrdersController {
 constructor(private readonly orders:OrdersService){}
 @Get() @ApiOperation({summary:'List only the signed-in customer orders, or staff orders'})
 findAll(@Req() req:UserRequest){ const user=req.user; const rows=user.roles.includes('staff')?this.orders.findAll():user.roles.includes('restaurant')?this.orders.findAll().filter(order=>order.restaurantId===user.restaurantId):user.roles.includes('courier')?this.orders.findAll().filter(order=>order.courierId===user.id):this.orders.findForCustomer(user.id); return {items:rows,total:rows.length}; }
 @Get('staff/summary') @UseGuards(RolesGuard) @Roles('staff','restaurant') staffSummary(){return {message:'Staff access granted',totalOrders:this.orders.findAll().length};}
 @Get(':id') @UseGuards(OrderPolicyGuard) @CheckPolicy('read') findOne(@Param('id',ParseIntPipe) id:number,@Req() req:UserRequest){return req.order;}
 @Post() @ApiOperation({summary:'Create an order and queue a non-blocking confirmation'})
 create(@Body() dto:CreateOrderDto,@Req() req:UserRequest){ const order=this.orders.create({customerId:req.user.id,customerEmail:req.user.email,customerName:req.user.email.split('@')[0],restaurantId:dto.restaurantId,restaurantName:dto.restaurantName,area:dto.area,lines:dto.lines}); return order; }
 @Patch(':id/cancel') @UseGuards(OrderPolicyGuard) @CheckPolicy('cancel') cancel(@Param('id',ParseIntPipe) id:number,@Req() req:UserRequest){return this.orders.cancelOrder((req as any).order);}
 @Patch(':id/status') @UseGuards(RolesGuard,OrderPolicyGuard) @Roles('courier','restaurant','staff') @CheckPolicy('updateStatus') updateStatus(@Param('id',ParseIntPipe) id:number,@Body() dto:UpdateStatusDto,@Req() req:UserRequest){return this.orders.updateStatusOnOrder((req as any).order,dto.status);}
 @Post(':id/confirmation') @UseGuards(OrderPolicyGuard) @CheckPolicy('read') confirmation(@Param('id',ParseIntPipe) id:number,@Req() req:UserRequest){return this.orders.resendConfirmationForOrder((req as any).order);}
}
