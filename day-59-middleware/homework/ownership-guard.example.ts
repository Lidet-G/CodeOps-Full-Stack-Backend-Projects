import { CanActivate, ExecutionContext, Injectable, NotFoundException } from '@nestjs/common';
import { Request } from 'express';

interface RequestWithUser extends Request { user?: { id: number } }

@Injectable()
export class OwnershipGuard implements CanActivate {
  // Temporary in-memory example: order 1 belongs to user 10.
  private readonly orderOwners = new Map<number, number>([[1, 10], [2, 20]]);

  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest<RequestWithUser>();
    const orderId = Number(req.params.id);
    const currentUserId = req.user?.id ?? 10; // hard-coded user for this exercise
    const ownerId = this.orderOwners.get(orderId);
    if (ownerId === undefined) throw new NotFoundException('Order not found');
    return ownerId === currentUserId;
  }
}
