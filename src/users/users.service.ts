import { Injectable, OnModuleInit } from '@nestjs/common';
import { User, UserRole } from './user.interface';
import { UsersRepository } from './users.repository';
import { USERS_SEED } from './users.seed';
@Injectable()
export class UsersService implements OnModuleInit, UsersRepository {
 private readonly users=new Map<number,User>(); private nextId=1;
 async onModuleInit(){ for(const seed of USERS_SEED){ if(this.findByEmailSync(seed.email)) continue; this.createWithHash(seed.email,seed.passwordHash,[...seed.roles], 'restaurantId' in seed ? seed.restaurantId : undefined); } }
 private findByEmailSync(email:string){ return [...this.users.values()].find(u=>u.email.toLowerCase()===email.toLowerCase()); }
 async findByEmail(email:string){ return this.findByEmailSync(email); }
 findById(id:number){ return this.users.get(id); }
 async create(email:string,passwordHash:string,roles:UserRole[]=['customer']){ return this.createWithHash(email,passwordHash,roles); }
 private createWithHash(email:string,passwordHash:string,roles:UserRole[],restaurantId?:number):User { const user:User={id:this.nextId++,email:email.toLowerCase(),passwordHash,roles,restaurantId,refreshHash:null}; this.users.set(user.id,user); return user; }
 async setRefreshHash(id:number,hash:string){ const user=this.users.get(id); if(user) user.refreshHash=hash; }
 async clearRefreshHash(id:number){ const user=this.users.get(id); if(user) user.refreshHash=null; }
 findAll(){ return [...this.users.values()]; }
}
