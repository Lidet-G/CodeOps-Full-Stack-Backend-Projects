import { IsIn } from 'class-validator';

export class UpdateStatusDto {
  @IsIn(['PENDING', 'CONFIRMED', 'PREPARING', 'READY', 'COMPLETED'])
  status!: string;
}
