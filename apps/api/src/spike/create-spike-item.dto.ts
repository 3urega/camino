import { ApiProperty } from '@nestjs/swagger';

export class CreateSpikeItemDto {
  @ApiProperty({ example: 'hello spike' })
  message!: string;
}