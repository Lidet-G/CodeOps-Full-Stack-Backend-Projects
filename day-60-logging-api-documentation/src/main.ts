import 'reflect-metadata';
import 'dotenv/config';
import { randomUUID } from 'crypto';
import { writeFileSync } from 'fs';
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { AppModule } from './app.module';
import { setupSwagger } from './common/swagger.setup';
import { AllExceptionsFilter } from './common/all-exceptions.filter';
import { Logger } from 'nestjs-pino';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });
  app.useLogger(app.get(Logger));

  // Set the id before nestjs-pino reads the request. It is reused by the response and every request log.
  app.use((request: Request, response: Response, next: NextFunction) => {
    const incomingId = request.headers['x-request-id'];
    const requestId = typeof incomingId === 'string' && incomingId.length > 0
      ? incomingId
      : randomUUID();
    (request as Request & { id?: string }).id = requestId;
    request.headers['x-request-id'] = requestId;
    response.setHeader('x-request-id', requestId);
    next();
  });

  app.setGlobalPrefix('api/v1');
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  app.useGlobalFilters(new AllExceptionsFilter());

  let document;
  if (process.env.NODE_ENV !== 'production') {
    document = setupSwagger(app);
  }

  if (process.env.EXPORT_OPENAPI === '1') {
    if (!document) {
      document = setupSwagger(app);
    }
    await app.init();
    writeFileSync('openapi.json', JSON.stringify(document, null, 2) + '\n', 'utf8');
    await app.close();
    return;
  }

  const port = Number(process.env.PORT ?? 3000);
  await app.listen(port);
}

bootstrap();
