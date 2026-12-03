import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { ArrayMinSize, IsArray, IsIn, IsInt, IsOptional, IsString, Length, Matches, Min, ValidateNested } from 'class-validator';

export class OrderLineInputDto {
  /** Existing dish id from GET /api/v1/dishes. */
  @ApiProperty({ example: 1, minimum: 1 })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  dishId!: number;

  @ApiProperty({ example: 2, minimum: 1, maximum: 20 })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  quantity!: number;
}

export class CreateOrderDto {
  /** Customer's full name. */
  @ApiProperty({ example: 'Mekdes Abebe' })
  @IsString()
  @Length(2, 80)
  customer!: string;

  /** One of the four delivery areas supported by the sample API. */
  @ApiProperty({ example: 'Bole', enum: ['Bole', 'Kazanchis', 'Piassa', 'Mexico'] })
  @IsIn(['Bole', 'Kazanchis', 'Piassa', 'Mexico'])
  area!: string;

  /** Optional TeleBirr number in 09XXXXXXXX format. */
  @ApiPropertyOptional({ example: '0912345678', description: 'TeleBirr number, 09XXXXXXXX format.' })
  @IsOptional()
  @Matches(/^09\d{8}$/)
  phone?: string;

  @ApiProperty({ type: [OrderLineInputDto], minItems: 1, example: [{ dishId: 1, quantity: 2 }] })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => OrderLineInputDto)
  lines!: OrderLineInputDto[];
}

export class UpdateOrderStatusDto {
  @ApiProperty({ example: 'preparing', enum: ['pending', 'preparing', 'ready', 'delivered', 'cancelled'] })
  @IsIn(['pending', 'preparing', 'ready', 'delivered', 'cancelled'])
  status!: string;
}

export class OrderLineDto {
  @ApiProperty({ example: 1 })
  dishId!: number;

  @ApiProperty({ example: 'Kitfo' })
  dishName!: string;

  @ApiProperty({ example: 2 })
  quantity!: number;

  @ApiProperty({ example: 45000, description: 'Price per item in whole santim.' })
  unitPriceSantim!: number;
}

export class OrderDto {
  @ApiProperty({ example: 1001 })
  id!: number;

  @ApiProperty({ example: 'Mekdes Abebe' })
  customer!: string;

  @ApiProperty({ example: 'Bole' })
  area!: string;

  @ApiProperty({ example: 'pending' })
  status!: string;

  @ApiProperty({ example: 90000, description: 'Computed from order lines in whole santim. Do not send this field.' })
  totalSantim!: number;

  @ApiProperty({ type: [OrderLineDto] })
  lines!: OrderLineDto[];

  @ApiProperty({ example: '2026-12-03T10:00:00.000Z' })
  createdAt!: string;
}

export class ReceiptDto {
  @ApiProperty({ example: 1001 })
  orderId!: number;

  @ApiProperty({ example: 90000, description: 'Whole santim. 90000 is 900.00 ETB.' })
  totalSantim!: number;

  @ApiProperty({ example: 'ETB' })
  currency!: string;
}
