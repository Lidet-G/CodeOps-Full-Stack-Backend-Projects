import { User, UserRole } from './user.interface';

export const USERS_REPOSITORY = Symbol('USERS_REPOSITORY');

export interface UsersRepository {
  findByEmail(email: string): Promise<User | undefined>;
  findById(id: number): User | undefined;
  create(email: string, passwordHash: string, roles?: UserRole[]): Promise<User>;
  setRefreshHash(userId: number, refreshHash: string): Promise<void>;
  clearRefreshHash(userId: number): Promise<void>;
}
