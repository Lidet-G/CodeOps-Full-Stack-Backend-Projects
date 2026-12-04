import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { User } from '../users/user.interface';
import { Order } from './order.interface';
@Injectable()
export class OrderPolicy {
 private isStaff(user:User){ return user.roles.includes('staff'); }
 canRead(user:User,order:Order){ return this.isStaff(user) || (user.roles.includes('customer') && order.customerId===user.id) || (user.roles.includes('courier') && order.courierId===user.id) || (user.roles.includes('restaurant') && user.restaurantId===order.restaurantId); }
 canCancel(user:User,order:Order){ return this.isStaff(user) || (user.roles.includes('customer') && order.customerId===user.id && order.status==='PENDING'); }
 canUpdateStatus(user:User,order:Order){ return this.isStaff(user) || (user.roles.includes('restaurant') && user.restaurantId===order.restaurantId) || (user.roles.includes('courier') && order.courierId===user.id && order.status==='ON_THE_WAY'); }
 assertRead(user:User,order:Order){ if(!this.canRead(user,order)) throw new NotFoundException('Order not found'); }
 assertCancel(user:User,order:Order){ if(!this.canCancel(user,order)) throw new NotFoundException('Order not found'); }
 assertUpdateStatus(user:User,order:Order){ if(!this.canUpdateStatus(user,order)) throw new ForbiddenException('You cannot update this order status'); }
}
