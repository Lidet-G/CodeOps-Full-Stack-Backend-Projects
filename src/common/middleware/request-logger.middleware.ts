import { Injectable,NestMiddleware,Logger } from '@nestjs/common';
import { NextFunction,Request,Response } from 'express';
@Injectable() export class RequestLoggerMiddleware implements NestMiddleware { private readonly logger=new Logger('HttpRequest'); use(req:Request & {requestId?:string},res:Response,next:NextFunction){const started=Date.now();res.on('finish',()=>this.logger.log(JSON.stringify({method:req.method,path:req.path,statusCode:res.statusCode,durationMs:Date.now()-started,requestId:req.requestId})));next();} }
