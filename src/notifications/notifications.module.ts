import { Module } from '@nestjs/common';
import { MAILER_SERVICE } from './mail/mailer.interface';
import { ConsoleMailerService } from './mail/console-mailer.service';
import { BrokenMailerService } from './mail/broken-mailer.service';
import { NotificationsService } from './notifications.service';
@Module({providers:[ConsoleMailerService,BrokenMailerService,{provide:MAILER_SERVICE,useFactory:()=>process.env.MAILER_MODE==='broken'?new BrokenMailerService():new ConsoleMailerService()},NotificationsService],exports:[NotificationsService]}) export class NotificationsModule {}
