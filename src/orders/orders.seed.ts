import { Order } from './order.types';

export const ORDERS: Order[] = [
  { id: 1, customer: 'Alem', area: 'Bole', status: 'PENDING', restaurantId: 1, totalSantim: 95000 },
  { id: 2, customer: 'Betty', area: 'Bole', status: 'PREPARING', restaurantId: 1, totalSantim: 45000 },
  { id: 3, customer: 'Dawit', area: 'Kazanchis', status: 'CONFIRMED', restaurantId: 3, totalSantim: 70000 },
  { id: 4, customer: 'Eden', area: 'Piassa', status: 'READY', restaurantId: 4, totalSantim: 30000 },
  { id: 5, customer: 'Fikru', area: 'Megenagna', status: 'COMPLETED', restaurantId: 5, totalSantim: 56000 },
  { id: 6, customer: 'Genet', area: 'Bole', status: 'PENDING', restaurantId: 2, totalSantim: 40000 },
  { id: 7, customer: 'Hana', area: 'Kazanchis', status: 'PREPARING', restaurantId: 3, totalSantim: 22000 },
  { id: 8, customer: 'Ibrahim', area: 'Piassa', status: 'CONFIRMED', restaurantId: 4, totalSantim: 65000 },
  { id: 9, customer: 'Jemal', area: 'Megenagna', status: 'PENDING', restaurantId: 5, totalSantim: 38000 },
  { id: 10, customer: 'Kalkidan', area: 'Bole', status: 'COMPLETED', restaurantId: 1, totalSantim: 50000 },
  { id: 11, customer: 'Liya', area: 'Kazanchis', status: 'READY', restaurantId: 3, totalSantim: 25000 },
  { id: 12, customer: 'Mekdes', area: 'Piassa', status: 'PENDING', restaurantId: 4, totalSantim: 30000 },
  { id: 13, customer: 'Nahom', area: 'Megenagna', status: 'PREPARING', restaurantId: 5, totalSantim: 18000 },
  { id: 14, customer: 'Rahel', area: 'Bole', status: 'CONFIRMED', restaurantId: 2, totalSantim: 82000 }
];
