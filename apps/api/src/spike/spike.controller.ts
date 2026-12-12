import { Body, Controller, Get, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { ApiCreatedResponse, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { CreateSpikeItemDto } from './create-spike-item.dto';
import { SpikeItemDto } from './spike-item.dto';
import { SpikeService } from './spike.service';

@ApiTags('spike')
@Controller('spike')
export class SpikeController {
  constructor(private readonly spike: SpikeService) {}

  @Get('items')
  @ApiOkResponse({ type: SpikeItemDto, isArray: true })
  list(): SpikeItemDto[] {
    return this.spike.list();
  }

  @Post('items')
  @HttpCode(HttpStatus.CREATED)
  @ApiCreatedResponse({ type: SpikeItemDto })
  create(@Body() body: CreateSpikeItemDto): SpikeItemDto {
    return this.spike.create(body.message);
  }
}