import { ApiProperty } from '@nestjs/swagger';
import { UserRole } from '../../users/user.interface';

export class AuthUserDto {
  @ApiProperty() id: number;
  @ApiProperty() email: string;
  @ApiProperty({ isArray: true, example: ['customer'] }) roles: UserRole[];
}
