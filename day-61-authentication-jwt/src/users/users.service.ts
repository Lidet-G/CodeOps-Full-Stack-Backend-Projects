import { Injectable, OnModuleInit } from '@nestjs/common';
import { User, UserRole } from './user.interface';
import { UsersRepository } from './users.repository';
import { USERS_SEED } from './users.seed';

@Injectable()
export class UsersService implements OnModuleInit, UsersRepository {
  private readonly users = new Map<number, User>();
  private nextId = 1;

  async onModuleInit() {
    for (const seed of USERS_SEED) {
      if (this.findByEmailSync(seed.email)) continue;
      this.createWithHash(seed.email, seed.passwordHash, [...seed.roles]);
    }
  }

  private findByEmailSync(email: string) {
    return [...this.users.values()].find((user) => user.email.toLowerCase() === email.toLowerCase());
  }

  async findByEmail(email: string): Promise<User | undefined> {
    return this.findByEmailSync(email);
  }

  findById(id: number): User | undefined {
    return this.users.get(id);
  }

  async create(email: string, passwordHash: string, roles: UserRole[] = ['customer']): Promise<User> {
    return this.createWithHash(email, passwordHash, roles);
  }

  private createWithHash(email: string, passwordHash: string, roles: UserRole[]): User {
    const user: User = { id: this.nextId++, email: email.toLowerCase(), passwordHash, roles, refreshHash: null };
    this.users.set(user.id, user);
    return user;
  }

  async setRefreshHash(userId: number, refreshHash: string): Promise<void> {
    const user = this.users.get(userId);
    if (user) user.refreshHash = refreshHash;
  }

  async clearRefreshHash(userId: number): Promise<void> {
    const user = this.users.get(userId);
    if (user) user.refreshHash = null;
  }
}
