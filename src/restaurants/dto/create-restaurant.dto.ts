import { IsBoolean, IsIn, IsOptional, IsString, MinLength } from 'class-validator';
import { AREAS, Area } from '../../common/area';

export class CreateRestaurantDto {
  @IsString()
  @MinLength(2)
  name!: string;

  @IsIn(AREAS)
  area!: Area;

  @IsOptional()
  @IsBoolean()
  isOpen?: boolean;
}
