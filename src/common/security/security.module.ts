import { MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
import { SanitiseMiddleware } from './sanitise.middleware';
@Module({providers:[SanitiseMiddleware],exports:[SanitiseMiddleware]}) export class SecurityModule implements NestModule { configure(consumer:MiddlewareConsumer){consumer.apply(SanitiseMiddleware).forRoutes({path:'{*splat}',method:RequestMethod.ALL});} }
