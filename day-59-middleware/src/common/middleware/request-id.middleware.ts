import { Injectable, NestMiddleware } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { NextFunction, Request, Response } from 'express';

@Injectable()
export class RequestIdMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const incomingId = req.headers['x-request-id'];
    const id = (Array.isArray(incomingId) ? incomingId[0] : incomingId) ?? randomUUID();

    req.headers['x-request-id'] = id;
    res.setHeader('x-request-id', id);
    next();
  }
}
