import { ApiProperty } from '@nestjs/swagger';

export class MessageResponseDto {
  @ApiProperty({ example: 'Order deleted successfully' })
  message!: string;
}

export class ErrorResponseDto {
  @ApiProperty({ example: 404 })
  statusCode!: number;

  @ApiProperty({ example: 'Order 99 was not found' })
  message!: string;

  @ApiProperty({ example: '/api/v1/orders/99' })
  path!: string;

  @ApiProperty({ example: '2026-12-03T10:00:00.000Z' })
  timestamp!: string;

  @ApiProperty({ example: 'a-request-id-123' })
  requestId!: string;
}
