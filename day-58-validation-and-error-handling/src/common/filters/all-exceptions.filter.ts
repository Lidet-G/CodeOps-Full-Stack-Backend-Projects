import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';
import {
  DishNotFoundError,
  DishNotOnMenuError,
  DuplicateNameError,
  InvalidTransitionError,
  OrderNotFoundError,
  PaymentDeclinedError,
  RestaurantClosedError,
  RestaurantNotFoundError,
} from '../errors/domain-errors';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const context = host.switchToHttp();
    const response = context.getResponse<Response>();
    const request = context.getRequest<Request>();
    const { status, message } = this.translate(exception);

    if (status >= 500) {
      const error = exception instanceof Error ? exception.stack : String(exception);
      this.logger.error(error);
    }

    response.status(status).json({
      statusCode: status,
      message,
      path: request.originalUrl || request.url,
      timestamp: new Date().toISOString(),
      requestId: request.headers['x-request-id'] ?? null,
    });
  }

  private translate(
    exception: unknown,
  ): { status: number; message: string | string[] } {
    if (exception instanceof HttpException) {
      const body = exception.getResponse();
      if (typeof body === 'object' && body !== null && 'message' in body) {
        const value = (body as { message: unknown }).message;
        return {
          status: exception.getStatus(),
          message: Array.isArray(value) || typeof value === 'string'
            ? value
            : exception.message,
        };
      }
      return { status: exception.getStatus(), message: exception.message };
    }

    if (exception instanceof OrderNotFoundError) {
      return { status: HttpStatus.NOT_FOUND, message: exception.message };
    }
    if (exception instanceof RestaurantNotFoundError) {
      return { status: HttpStatus.NOT_FOUND, message: exception.message };
    }
    if (exception instanceof DishNotFoundError) {
      return { status: HttpStatus.NOT_FOUND, message: exception.message };
    }
    if (exception instanceof InvalidTransitionError) {
      return { status: HttpStatus.CONFLICT, message: exception.message };
    }
    if (exception instanceof RestaurantClosedError) {
      return { status: HttpStatus.CONFLICT, message: exception.message };
    }
    if (exception instanceof DishNotOnMenuError) {
      return { status: HttpStatus.UNPROCESSABLE_ENTITY, message: exception.message };
    }
    if (exception instanceof DuplicateNameError) {
      return { status: HttpStatus.CONFLICT, message: exception.message };
    }
    if (exception instanceof PaymentDeclinedError) {
      return { status: HttpStatus.PAYMENT_REQUIRED, message: exception.message };
    }

    return { status: HttpStatus.INTERNAL_SERVER_ERROR, message: 'Internal server error' };
  }
}
