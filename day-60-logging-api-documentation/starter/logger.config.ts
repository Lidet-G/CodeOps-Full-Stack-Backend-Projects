import { randomUUID } from 'crypto';
import { Params } from 'nestjs-pino';

/** Pino configuration shared by every request and service log. */
export const loggerConfig: Params = {
  pinoHttp: {
    level: process.env.LOG_LEVEL ?? 'info',
    customAttributeKeys: { reqId: 'requestId' },
    quietReqLogger: true,
    customLogLevel: (_request, response, error) => {
      if (error || response.statusCode >= 500) return 'error';
      if (response.statusCode >= 400) return 'warn';
      return 'info';
    },
    genReqId: (request) => {
      const incomingId = request.headers['x-request-id'];
      return typeof incomingId === 'string' && incomingId.length > 0
        ? incomingId
        : randomUUID();
    },
    redact: {
      paths: [
        'req.headers.authorization',
        'req.headers.x-api-key',
        'req.body.phone',
        'authorization',
        'x-api-key',
        'phone',
        '*.phone'
      ],
      censor: '[redacted]'
    },
    transport:
      process.env.NODE_ENV === 'development'
        ? {
            target: 'pino-pretty',
            options: { colorize: true, singleLine: true, translateTime: 'SYS:standard' }
          }
        : undefined,
    customProps: (request) => ({
      phone: (request as any).body?.phone,
      authorization: request.headers.authorization,
      'x-api-key': request.headers['x-api-key']
    })
  }
};
