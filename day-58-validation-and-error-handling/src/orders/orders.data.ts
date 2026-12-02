import { Order } from './order';
import { OrderStatus } from '../common/types';

export const orders: Order[] = [
  { id: 1, customer: 'Almaz Bekele', phone: '0912345678', area: 'Bole', restaurantId: 1, lines: [{ dishId: 1, quantity: 1 }], isScheduled: false, status: OrderStatus.PENDING, totalSantim: 45000 },
  { id: 2, customer: 'Dawit Kebede', phone: '+251912345679', area: 'Kazanchis', restaurantId: 3, lines: [{ dishId: 5, quantity: 2 }], isScheduled: false, status: OrderStatus.PREPARING, totalSantim: 44000 },
  { id: 3, customer: 'Mimi Tesfaye', phone: '0912345680', area: 'Piassa', restaurantId: 4, lines: [{ dishId: 6, quantity: 1 }], isScheduled: false, status: OrderStatus.DELIVERED, totalSantim: 30000 },
  { id: 4, customer: 'Abel Girma', phone: '0912345681', area: 'Megenagna', restaurantId: 5, lines: [{ dishId: 7, quantity: 2 }], isScheduled: false, status: OrderStatus.PENDING, totalSantim: 56000 },
  { id: 5, customer: 'Hana Alemu', phone: '0912345682', area: 'Bole', restaurantId: 2, lines: [{ dishId: 3, quantity: 1 }], isScheduled: false, status: OrderStatus.ON_THE_WAY, totalSantim: 50000 },
  { id: 6, customer: 'Yonas Fikru', phone: '0912345683', area: 'Kazanchis', restaurantId: 3, lines: [{ dishId: 5, quantity: 1 }], isScheduled: false, status: OrderStatus.CANCELLED, totalSantim: 22000 },
  { id: 7, customer: 'Selam Worku', phone: '0912345684', area: 'Piassa', restaurantId: 4, lines: [{ dishId: 6, quantity: 1 }], isScheduled: false, status: OrderStatus.PENDING, totalSantim: 30000 },
  { id: 8, customer: 'Bereket Tadesse', phone: '0912345685', area: 'Bole', restaurantId: 1, lines: [{ dishId: 2, quantity: 2 }], isScheduled: false, status: OrderStatus.PREPARING, totalSantim: 50000 },
];
