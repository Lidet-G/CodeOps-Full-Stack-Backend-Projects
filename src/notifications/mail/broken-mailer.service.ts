import { Injectable } from '@nestjs/common';
import { MailerService,MailMessage } from './mailer.interface';
@Injectable() export class BrokenMailerService implements MailerService { async send(_message:MailMessage):Promise<void>{throw new Error('Deliberate mail provider outage for the Day 65 exercise');} }
