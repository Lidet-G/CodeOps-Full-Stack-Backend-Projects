import { IsEnum } from 'class-validator';
import { OrderStatus } from '../common/types';

export class UpdateStatusDto {
  @IsEnum(OrderStatus)
  status!: OrderStatus;
}
