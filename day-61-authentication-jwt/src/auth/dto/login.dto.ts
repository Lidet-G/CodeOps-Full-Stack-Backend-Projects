import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';

export class LoginDto {
  @ApiProperty({ example: 'almaz@example.et' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'AlmazDemo!61' })
  @IsString()
  @MinLength(8)
  password: string;
}
