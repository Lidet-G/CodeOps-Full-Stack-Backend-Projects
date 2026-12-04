export type UserRole = 'customer' | 'courier' | 'restaurant' | 'staff';
export interface User { id:number; email:string; passwordHash:string; roles:UserRole[]; restaurantId?:number; refreshHash:string|null; }
export type PublicUser = Pick<User,'id'|'email'|'roles'|'restaurantId'>;
