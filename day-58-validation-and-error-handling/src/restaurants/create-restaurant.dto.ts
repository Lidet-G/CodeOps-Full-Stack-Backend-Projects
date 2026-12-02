import { IsBoolean, IsIn, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateRestaurantDto {
  @IsString()
  @MinLength(2)
  name!: string;

  @IsIn(['Bole', 'Kazanchis', 'Piassa', 'Megenagna'])
  area!: string;

  @IsOptional()
  @IsBoolean()
  isOpen?: boolean;
}
