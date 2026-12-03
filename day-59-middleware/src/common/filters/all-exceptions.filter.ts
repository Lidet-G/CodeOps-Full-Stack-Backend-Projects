import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus, Logger } from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const req = ctx.getRequest<Request>();
    const res = ctx.getResponse<Response>();
    const statusCode = exception instanceof HttpException
      ? exception.getStatus()
      : HttpStatus.INTERNAL_SERVER_ERROR;

    let message = 'Internal server error';
    if (exception instanceof HttpException) {
      const response = exception.getResponse();
      if (typeof response === 'string') message = response;
      else if (typeof response === 'object' && response !== null && 'message' in response) {
        const value = (response as { message: string | string[] }).message;
        message = Array.isArray(value) ? value.join(', ') : value;
      }
    } else {
      this.logger.error(exception instanceof Error ? exception.message : 'Unknown error');
    }

    const requestHeader = req.headers['x-request-id'];
    const requestId = Array.isArray(requestHeader) ? requestHeader[0] : requestHeader ?? null;
    res.status(statusCode).json({
      statusCode,
      message,
      path: req.url,
      timestamp: new Date().toISOString(),
      requestId,
    });
  }
}
