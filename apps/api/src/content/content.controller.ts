import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { ApiNotFoundResponse, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import {
  EditorialDayDetailResponseDto,
  EditorialProgramsListResponseDto,
  EditorialProgramResponseDto,
} from './content.dto';
import { ContentService } from './content.service';

@ApiTags('content')
@Controller('content')
export class ContentController {
  constructor(private readonly content: ContentService) {}

  @Get('programs')
  @ApiOkResponse({ type: EditorialProgramsListResponseDto })
  listPrograms(): Promise<EditorialProgramsListResponseDto> {
    return this.content.listPrograms();
  }

  @Get('programs/:slug')
  @ApiOkResponse({ type: EditorialProgramResponseDto })
  @ApiNotFoundResponse({ description: 'Unknown program slug' })
  getProgram(@Param('slug') slug: string): Promise<EditorialProgramResponseDto> {
    return this.content.getProgramBySlug(slug);
  }

  @Get('programs/:slug/days/:ordinal')
  @ApiOkResponse({ type: EditorialDayDetailResponseDto })
  @ApiNotFoundResponse({ description: 'Unknown program or day ordinal' })
  getDay(
    @Param('slug') slug: string,
    @Param('ordinal', ParseIntPipe) ordinal: number,
  ): Promise<EditorialDayDetailResponseDto> {
    return this.content.getDayByProgramSlugAndOrdinal(slug, ordinal);
  }
}