import { Inject,Injectable,Logger } from '@nestjs/common';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import * as Handlebars from 'handlebars';
import { Order } from '../orders/order.interface';
import { MAILER_SERVICE,MailerService,MailMessage } from './mail/mailer.interface';
function formatEtb(santim:number){return new Intl.NumberFormat('en-ET',{style:'currency',currency:'ETB'}).format(santim/100);}
@Injectable() export class NotificationsService {
 private readonly logger=new Logger(NotificationsService.name); private readonly sent=new Set<string>(); private htmlTemplate?:Handlebars.TemplateDelegate; private textTemplate?:Handlebars.TemplateDelegate;
 constructor(@Inject(MAILER_SERVICE) private readonly mailer:MailerService){}
 private async templates(){if(!this.htmlTemplate){const dir=join(__dirname,'templates');const [html,text,header,footer]=await Promise.all([readFile(join(dir,'order-confirmed.hbs'),'utf8'),readFile(join(dir,'order-confirmed.txt.hbs'),'utf8'),readFile(join(dir,'partials','header.hbs'),'utf8'),readFile(join(dir,'partials','footer.hbs'),'utf8')]);Handlebars.registerPartial('header',header);Handlebars.registerPartial('footer',footer);Handlebars.registerHelper('formatEtb',formatEtb);this.htmlTemplate=Handlebars.compile(html);this.textTemplate=Handlebars.compile(text);}return {html:this.htmlTemplate!,text:this.textTemplate!};}
 async orderPlaced(order:Order):Promise<void>{const key=`order-confirmed:${order.id}`;if(this.sent.has(key))return;this.sent.add(key);void this.sendConfirmation(order,key).catch((error:unknown)=>{this.sent.delete(key);this.logger.error(`Confirmation failed for order ${order.id}: ${error instanceof Error?error.message:'unknown error'}`);});}
 private async sendConfirmation(order:Order,key:string){const templates=await this.templates();const data={...order,customer:order.customerName,appUrl:process.env.APP_URL||'http://localhost:3000'};const message:MailMessage={to:order.customerEmail,subject:`Order #${order.id} confirmed — ${order.restaurantName} · ${formatEtb(order.totalSantim)}`,html:templates.html(data),text:templates.text(data),idempotencyKey:key};await this.mailer.send(message);}
}
