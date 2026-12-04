import { Module } from '@nestjs/common';
import { RolesGuard } from '../common/guards/roles.guard';
import { NotificationsModule } from '../notifications/notifications.module';
import { OrderPolicy } from './order-policy';
import { OrderPolicyGuard } from './order-policy.guard';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';
@Module({imports:[NotificationsModule],controllers:[OrdersController],providers:[OrdersService,RolesGuard,OrderPolicy,OrderPolicyGuard],exports:[OrdersService,OrderPolicy]}) export class OrdersModule {}
