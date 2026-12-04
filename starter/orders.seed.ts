// Two customers own separate orders; the courier is assigned to order 1002.
export const ORDERS_SEED = [
  { id: 1001, customerId: 1, customerEmail: 'almaz@example.et', restaurantId: 1, restaurantName: 'Bole Kitchen', area: 'Bole', status: 'PENDING', totalSantim: 90000 },
  { id: 1002, customerId: 2, customerEmail: 'dawit@example.et', courierId: 3, restaurantId: 2, restaurantName: 'Addis Traditional House', area: 'Kazanchis', status: 'ON_THE_WAY', totalSantim: 25000 },
] as const;
