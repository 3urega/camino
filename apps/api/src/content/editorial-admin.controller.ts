import {
  BadRequestException,
  Body,
  Controller,
  Param,
  ParseIntPipe,
  Patch,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiForbiddenResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiTags,
} from '@nestjs/swagger';
import {
  patchEditorialContentBlockBodySchema,
  patchEditorialDayBodySchema,
} from '@camino/schemas';
import { ContentService } from './content.service';
import {
  PatchEditorialContentBlockBodyDto,
  PatchEditorialContentBlockResponseDto,
  PatchEditorialDayBodyDto,
  PatchEditorialDayResponseDto,
} from './editorial-admin.dto';
import { EditorialWriteGuard } from './editorial-write.guard';

@ApiTags('admin')
@Controller('content')
@UseGuards(EditorialWriteGuard)
export class EditorialAdminController {
  constructor(private readonly content: ContentService) {}

  @Patch('programs/:slug/days/:ordinal')
  @ApiOkResponse({ type: PatchEditorialDayResponseDto })
  @ApiBadRequestResponse({ description: 'Invalid request body' })
  @ApiForbiddenResponse({ description: 'Editorial write disabled' })
  @ApiNotFoundResponse({ description: 'Unknown program or day' })
  patchDay(
    @Param('slug') slug: string,
    @Param('ordinal', ParseIntPipe) ordinal: number,
    @Body() body: PatchEditorialDayBodyDto,
  ) {
    const parsed = patchEditorialDayBodySchema.safeParse(body);
    if (!parsed.success) {
      throw new BadRequestException(parsed.error.flatten().fieldErrors);
    }
    return this.content.patchDayByProgramSlugAndOrdinal(slug, ordinal, parsed.data);
  }

  @Patch('blocks/:blockId')
  @ApiOkResponse({ type: PatchEditorialContentBlockResponseDto })
  @ApiBadRequestResponse({ description: 'Invalid request body' })
  @ApiForbiddenResponse({ description: 'Editorial write disabled' })
  @ApiNotFoundResponse({ description: 'Unknown block id' })
  patchBlock(@Param('blockId') blockId: string, @Body() body: PatchEditorialContentBlockBodyDto) {
    const parsed = patchEditorialContentBlockBodySchema.safeParse(body);
    if (!parsed.success) {
      throw new BadRequestException(parsed.error.flatten().fieldErrors);
    }
    return this.content.patchContentBlock(blockId, parsed.data);
  }
}