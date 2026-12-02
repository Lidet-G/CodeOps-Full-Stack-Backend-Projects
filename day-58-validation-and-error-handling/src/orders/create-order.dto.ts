import { Type } from 'class-transformer';
import {
  ArrayNotEmpty,
  IsArray,
  IsBoolean,
  IsIn,
  IsInt,
  IsString,
  Min,
  Length,
  Validate,
  ValidateNested,
  ValidateIf,
} from 'class-validator';
import { IsTeleBirrNumber } from '../common/validators/is-telebirr-number.validator';
import { OrderLineDto } from './order-line.dto';
import { ScheduledNeedsTime } from './scheduled-needs-time.validator';

export class CreateOrderDto {
  @IsString()
  @Length(2, 80)
  customer!: string;

  @IsTeleBirrNumber()
  phone!: string;

  @IsIn(['Bole', 'Kazanchis', 'Piassa', 'Megenagna'])
  area!: string;

  @IsInt()
  @Min(1)
  restaurantId!: number;

  @IsBoolean()
  isScheduled!: boolean;

  // When scheduled is true, this field must be a valid future date.
  @ValidateIf((dto: CreateOrderDto) => dto.isScheduled === true)
  @Type(() => Date)
  @Validate(ScheduledNeedsTime)
  scheduledFor?: Date;

  @IsArray()
  @ArrayNotEmpty()
  @ValidateNested({ each: true })
  @Type(() => OrderLineDto)
  lines!: OrderLineDto[];
}
