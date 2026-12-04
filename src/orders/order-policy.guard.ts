import { CanActivate,ExecutionContext,Injectable,NotFoundException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { OrdersService } from './orders.service';
import { OrderPolicy } from './order-policy';
import { ORDER_POLICY_KEY,OrderPolicyAction } from './check-policy.decorator';
@Injectable() export class OrderPolicyGuard implements CanActivate {
 constructor(private readonly orders:OrdersService,private readonly policy:OrderPolicy,private readonly reflector:Reflector){}
 canActivate(context:ExecutionContext){const action=this.reflector.getAllAndOverride<OrderPolicyAction>(ORDER_POLICY_KEY,[context.getHandler(),context.getClass()]);if(!action)return true;const req=context.switchToHttp().getRequest();const id=Number(req.params.id);if(!Number.isInteger(id))throw new NotFoundException('Order not found');const order=this.orders.findOne(id);req.order=order;const user=req.user;if(action==='read')this.policy.assertRead(user,order);if(action==='cancel')this.policy.assertCancel(user,order);if(action==='updateStatus')this.policy.assertUpdateStatus(user,order);return true;}
}
