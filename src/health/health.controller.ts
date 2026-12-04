import { Controller,Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { SkipThrottle } from '@nestjs/throttler';
import { Public } from '../auth/public.decorator';
@ApiTags('health') @Controller('health') @Public() @SkipThrottle()
export class HealthController { @Get() check(){return {status:'ok',service:'addis-eats-api'};} }
