import { IsIn } from 'class-validator';
export class UpdateStatusDto { @IsIn(['CONFIRMED','PREPARING','ON_THE_WAY','DELIVERED']) status:'CONFIRMED'|'PREPARING'|'ON_THE_WAY'|'DELIVERED'; }
