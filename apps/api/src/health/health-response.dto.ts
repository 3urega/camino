import { ApiProperty } from '@nestjs/swagger';

export class HealthResponseDto {
  @ApiProperty({ enum: ['ok', 'degraded'] })
  status!: 'ok' | 'degraded';

  @ApiProperty({ enum: ['up'] })
  api!: 'up';

  @ApiProperty({ enum: ['up', 'down', 'unknown'] })
  database!: 'up' | 'down' | 'unknown';
}