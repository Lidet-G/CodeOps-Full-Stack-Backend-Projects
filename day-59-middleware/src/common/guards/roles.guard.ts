import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Request } from 'express';
import { Role, ROLES_KEY } from '../decorators/roles.decorator';

interface RequestWithUser extends Request { user?: { roles: string[] } }

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const required = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(), context.getClass(),
    ]);
    if (!required?.length) return true;

    const req = context.switchToHttp().getRequest<RequestWithUser>();
    return required.some((role) => req.user?.roles?.includes(role));
  }
}
