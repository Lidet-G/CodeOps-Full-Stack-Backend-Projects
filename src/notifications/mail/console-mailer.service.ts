import { Injectable,Logger } from '@nestjs/common';
import { mkdir,writeFile,appendFile } from 'node:fs/promises';
import { join } from 'node:path';
import { MailerService,MailMessage } from './mailer.interface';
function maskEmail(email:string){const [name,domain]=email.split('@');return `${(name||'').slice(0,1)}***@${domain||'***'}`;}
@Injectable() export class ConsoleMailerService implements MailerService { private readonly logger=new Logger(ConsoleMailerService.name); async send(message:MailMessage){await mkdir(join(process.cwd(),'tmp','mail'),{recursive:true});const safeName=message.idempotencyKey.replace(/[^a-zA-Z0-9_-]/g,'_');await writeFile(join(process.cwd(),'tmp','mail',`${safeName}.html`),message.html,'utf8');await writeFile(join(process.cwd(),'tmp','mail',`${safeName}.txt`),message.text,'utf8');await appendFile(join(process.cwd(),'tmp','mail','send-count.log'),`${safeName}\n`,'utf8');await appendFile(join(process.cwd(),'tmp','mail','delivery.log'),`Email written for ${maskEmail(message.to)} (${safeName})\n`,'utf8');this.logger.log(`Email written for ${maskEmail(message.to)} (${safeName})`);} }
