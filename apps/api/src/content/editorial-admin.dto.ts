import { ApiPropertyOptional } from '@nestjs/swagger';

export class PatchEditorialDayBodyDto {
  @ApiPropertyOptional({ nullable: true, example: 'Jornada revisada' })
  title?: string | null;
}

export class PatchEditorialDayResponseDto {
  @ApiPropertyOptional({ example: 'muladhara' })
  programSlug!: string;

  @ApiPropertyOptional({ example: 2 })
  ordinal!: number;

  @ApiPropertyOptional({ nullable: true })
  title!: string | null;
}

export class PatchEditorialContentBlockBodyDto {
  @ApiPropertyOptional({ nullable: true })
  title?: string | null;

  @ApiPropertyOptional({ nullable: true })
  body?: string | null;
}

export class PatchEditorialContentBlockResponseDto {
  @ApiPropertyOptional()
  id!: string;

  @ApiPropertyOptional({ nullable: true })
  title!: string | null;

  @ApiPropertyOptional({ nullable: true })
  body!: string | null;
}