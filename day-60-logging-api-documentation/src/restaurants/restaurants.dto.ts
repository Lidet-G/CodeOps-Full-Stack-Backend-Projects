import { ApiProperty } from '@nestjs/swagger';

export class RestaurantDto {
  @ApiProperty({ example: 1 })
  id!: number;

  /** Restaurant display name. */
  @ApiProperty({ example: 'Bole Kitchen' })
  name!: string;

  /** Delivery area in Addis Ababa. */
  @ApiProperty({ example: 'Bole', enum: ['Bole', 'Kazanchis', 'Piassa', 'Mexico'] })
  area!: string;

  @ApiProperty({ example: true })
  isOpen!: boolean;
}
