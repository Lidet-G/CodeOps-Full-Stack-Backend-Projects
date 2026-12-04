import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerGuard,ThrottlerModule } from '@nestjs/throttler';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { JwtAuthGuard } from './auth/guards/jwt-auth.guard';
import { UsersModule } from './users/users.module';
import { RestaurantsModule } from './restaurants/restaurants.module';
import { OrdersModule } from './orders/orders.module';
import { SecurityModule } from './common/security/security.module';
import { UploadsModule } from './uploads/uploads.module';
import { NotificationsModule } from './notifications/notifications.module';
import { HealthController } from './health/health.controller';
import { MiddlewareConsumer,NestModule,RequestMethod } from '@nestjs/common';
import { RequestLoggerMiddleware } from './common/middleware/request-logger.middleware';
import { APP_FILTER } from '@nestjs/core';
import { ApiExceptionFilter } from './common/filters/api-exception.filter';
@Module({imports:[ConfigModule.forRoot({isGlobal:true}),ThrottlerModule.forRoot([{ttl:60000,limit:300}]),SecurityModule,UsersModule,AuthModule,RestaurantsModule,NotificationsModule,OrdersModule,UploadsModule],controllers:[HealthController],providers:[{provide:APP_GUARD,useClass:JwtAuthGuard},{provide:APP_GUARD,useClass:ThrottlerGuard},{provide:APP_FILTER,useClass:ApiExceptionFilter}]}) export class AppModule implements NestModule { configure(consumer:MiddlewareConsumer){consumer.apply(RequestLoggerMiddleware).forRoutes({path:'{*splat}',method:RequestMethod.ALL});} }
