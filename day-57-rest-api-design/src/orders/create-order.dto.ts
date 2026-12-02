import { IsIn, IsInt, IsString, Min, MinLength } from 'class-validator';

export class CreateOrderDto {
  @IsString()
  @MinLength(2)
  customer!: string;

  @IsIn(['Bole', 'Kazanchis', 'Piassa', 'Megenagna'])
  area!: string;

  @IsInt()
  @Min(1)
  restaurantId!: number;

  @IsInt()
  @Min(1)
  totalSantim!: number;
}
