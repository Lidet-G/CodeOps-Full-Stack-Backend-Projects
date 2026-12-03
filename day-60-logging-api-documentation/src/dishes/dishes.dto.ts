import { ApiProperty } from '@nestjs/swagger';

export class DishDto {
  @ApiProperty({ example: 1 })
  id!: number;

  /** Dish name shown on the menu. */
  @ApiProperty({ example: 'Kitfo' })
  name!: string;

  /** Price in whole santim. 45000 means 450.00 ETB. */
  @ApiProperty({ example: 45000, description: 'Whole santim. 45000 is 450.00 ETB.' })
  priceSantim!: number;

  @ApiProperty({ example: 1 })
  restaurantId!: number;
}
