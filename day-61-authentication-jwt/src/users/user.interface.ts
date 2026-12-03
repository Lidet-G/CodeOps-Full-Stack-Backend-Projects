export type UserRole = 'customer' | 'staff' | 'admin';

export interface User {
  id: number;
  email: string;
  passwordHash: string;
  roles: UserRole[];
  refreshHash: string | null;
}

export type PublicUser = Pick<User, 'id' | 'email' | 'roles'>;
