import { ApiProperty } from '@nestjs/swagger';

export class SpikeItemDto {
  @ApiProperty({ example: 1 })
  id!: number;

  @ApiProperty({ example: 'hello spike' })
  message!: string;

  @ApiProperty({ example: '2026-12-12T12:00:00.000Z' })
  createdAt!: string;
}