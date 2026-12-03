import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { USERS_REPOSITORY } from './users.repository';

@Module({
  providers: [UsersService, { provide: USERS_REPOSITORY, useExisting: UsersService }],
  exports: [UsersService, USERS_REPOSITORY],
})
export class UsersModule {}
