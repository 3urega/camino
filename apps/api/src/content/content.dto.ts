import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class EditorialMediaRefDto {
  @ApiProperty({ enum: ['image', 'audio', 'video'] })
  mediaType!: 'image' | 'audio' | 'video';

  @ApiProperty({ example: 'muladhara/01/principiante/image/v1/cover.jpg' })
  relativePath!: string;

  @ApiProperty({ example: 'v1' })
  version!: string;

  @ApiPropertyOptional({ example: 'cover', nullable: true })
  label!: string | null;
}

export class EditorialContentBlockDto {
  @ApiProperty()
  id!: string;

  @ApiProperty({ example: 'teaching' })
  kind!: string;

  @ApiProperty()
  sortOrder!: number;

  @ApiPropertyOptional({ nullable: true })
  title!: string | null;

  @ApiPropertyOptional({ nullable: true })
  body!: string | null;

  @ApiProperty({ type: [EditorialMediaRefDto] })
  mediaRefs!: EditorialMediaRefDto[];
}

export class EditorialDayModalityDto {
  @ApiProperty({ example: 'principiante' })
  slug!: string;

  @ApiPropertyOptional({ nullable: true })
  title!: string | null;

  @ApiProperty({ type: [EditorialContentBlockDto] })
  blocks!: EditorialContentBlockDto[];
}

export class EditorialDaySummaryDto {
  @ApiProperty({ example: 1 })
  ordinal!: number;

  @ApiPropertyOptional({ nullable: true })
  title!: string | null;
}

export class EditorialProgramCatalogEntryDto {
  @ApiProperty({ example: 'muladhara' })
  slug!: string;

  @ApiProperty()
  title!: string;

  @ApiPropertyOptional({ nullable: true })
  description!: string | null;

  @ApiProperty({ example: 1, description: 'Position in the 7-program journey (1 = Muladhara)' })
  journeyOrder!: number;
}

export class EditorialProgramsListResponseDto {
  @ApiProperty({ type: [EditorialProgramCatalogEntryDto] })
  programs!: EditorialProgramCatalogEntryDto[];
}

export class EditorialProgramResponseDto {
  @ApiProperty({ example: 'muladhara' })
  slug!: string;

  @ApiProperty()
  title!: string;

  @ApiPropertyOptional({ nullable: true })
  description!: string | null;

  @ApiProperty({ type: [EditorialDaySummaryDto] })
  days!: EditorialDaySummaryDto[];
}

export class EditorialDayDetailResponseDto {
  @ApiProperty({ example: 'muladhara' })
  programSlug!: string;

  @ApiProperty({ example: 1 })
  ordinal!: number;

  @ApiPropertyOptional({ nullable: true })
  title!: string | null;

  @ApiProperty({ type: [EditorialDayModalityDto] })
  modalities!: EditorialDayModalityDto[];
}