import { CallHandler, ExecutionContext, Injectable, Logger, NestInterceptor } from '@nestjs/common';
import { Observable, tap } from 'rxjs';
import { Request } from 'express';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger('HTTP');

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const req = context.switchToHttp().getRequest<Request>();
    const started = Date.now();
    const header = req.headers['x-request-id'];
    const requestId = Array.isArray(header) ? header[0] : header;
    const handler = `${context.getClass().name}.${context.getHandler().name}`;

    return next.handle().pipe(tap({
      next: () => this.writeLog(req, handler, requestId, started, 'ok'),
      error: (error: Error) => this.writeLog(req, handler, requestId, started, error.name),
    }));
  }

  private writeLog(req: Request, handler: string, id: string | undefined, started: number, outcome: string) {
    const duration = Date.now() - started;
    this.logger.log(`${req.method} ${req.url} -> ${handler} ${outcome} ${duration}ms [${id ?? 'no-id'}]`);
  }
}
