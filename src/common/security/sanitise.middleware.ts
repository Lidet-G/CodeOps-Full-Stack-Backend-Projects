import { Injectable, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';
function clean(value:any):any { if(typeof value==='string') return value.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'').replace(/javascript:/gi,'').trim(); if(Array.isArray(value)) return value.map(clean); if(value&&typeof value==='object'){const out:any={}; for(const [key,item] of Object.entries(value)){if(key.startsWith('$')||key.includes('.')) continue; out[key]=clean(item);} return out;} return value; }
@Injectable() export class SanitiseMiddleware implements NestMiddleware { use(req:Request,_res:Response,next:NextFunction){ if(req.body&&typeof req.body==='object') req.body=clean(req.body); next(); } }
