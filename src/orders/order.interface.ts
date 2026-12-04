export type OrderStatus='PENDING'|'CONFIRMED'|'PREPARING'|'ON_THE_WAY'|'DELIVERED'|'CANCELLED';
export interface OrderLine { name:string; quantity:number; priceSantim:number; }
export interface Order { id:number; customerId:number; customerEmail:string; customerName:string; restaurantId:number; restaurantName:string; courierId?:number; area:string; lines:OrderLine[]; totalSantim:number; status:OrderStatus; createdAt:string; }
