import { CanActivate, ExecutionContext, Injectable, UnauthorizedException, ForbiddenException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Reflector } from '@nestjs/core';
import { Request } from 'express';
import { API_KEY_REQUIRED } from '../decorators/api-key-required.decorator';

interface RequestWithUser extends Request { user?: { roles: string[] } }

@Injectable()
export class ApiKeyGuard implements CanActivate {
  constructor(private readonly config: ConfigService, private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const required = this.reflector.getAllAndOverride<boolean>(API_KEY_REQUIRED, [
      context.getHandler(), context.getClass(),
    ]);
    if (!required) return true;

    const req = context.switchToHttp().getRequest<RequestWithUser>();
    const header = req.headers['x-api-key'];
    const key = Array.isArray(header) ? header[0] : header;
    if (!key) throw new UnauthorizedException('x-api-key is required');

    const staffKey = this.config.get<string>('API_KEY');
    const customerKey = this.config.get<string>('CUSTOMER_API_KEY');
    if (staffKey && key === staffKey) {
      req.user = { roles: ['staff'] };
      return true;
    }
    if (customerKey && key === customerKey) {
      req.user = { roles: ['customer'] };
      return true;
    }
    throw new ForbiddenException('Invalid API key');
  }
}
