import { Injectable, NotFoundException } from '@nestjs/common';
import { Order, OrderStatus } from './order.interface';
import { NotificationsService } from '../notifications/notifications.service';
@Injectable()
export class OrdersService {
 constructor(private readonly notifications:NotificationsService){}
 private nextId=1003;
 private readonly orders:Order[]=[
  {id:1001,customerId:1,customerEmail:'almaz@example.et',customerName:'Almaz',restaurantId:1,restaurantName:'Bole Kitchen',area:'Bole',lines:[{name:'Kitfo',quantity:2,priceSantim:45000}],totalSantim:90000,status:'PENDING',createdAt:new Date().toISOString()},
  {id:1002,customerId:2,customerEmail:'dawit@example.et',customerName:'Dawit',restaurantId:2,restaurantName:'Addis Traditional House',courierId:3,area:'Kazanchis',lines:[{name:'Shiro',quantity:1,priceSantim:25000}],totalSantim:25000,status:'ON_THE_WAY',createdAt:new Date().toISOString()},
 ];
 findAll(){return this.orders;}
 findForCustomer(customerId:number){return this.orders.filter(o=>o.customerId===customerId);}
 findOne(id:number){const order=this.orders.find(o=>o.id===id); if(!order) throw new NotFoundException('Order not found'); return order;}
 create(input:{customerId:number;customerEmail:string;customerName:string;restaurantId:number;restaurantName:string;area:string;lines:{name:string;quantity:number;priceSantim:number}[]}){const totalSantim=input.lines.reduce((sum,line)=>sum+line.quantity*line.priceSantim,0); const order:Order={id:this.nextId++,customerId:input.customerId,customerEmail:input.customerEmail,customerName:input.customerName,restaurantId:input.restaurantId,restaurantName:input.restaurantName,area:input.area,lines:input.lines.map(line=>({name:line.name,quantity:line.quantity,priceSantim:line.priceSantim})),totalSantim,status:'PENDING',createdAt:new Date().toISOString()}; this.orders.push(order); this.notifications.orderPlaced(order); return order;}
 updateStatus(id:number,status:OrderStatus){const order=this.findOne(id); return this.updateStatusOnOrder(order,status);}
 updateStatusOnOrder(order:Order,status:OrderStatus){order.status=status; return order;}
 cancel(id:number){const order=this.findOne(id); return this.cancelOrder(order);}
 cancelOrder(order:Order){order.status='CANCELLED'; return order;}
 resendConfirmation(id:number){const order=this.findOne(id); return this.resendConfirmationForOrder(order);}
 resendConfirmationForOrder(order:Order){this.notifications.orderPlaced(order); return {accepted:true,orderId:order.id};}
}
