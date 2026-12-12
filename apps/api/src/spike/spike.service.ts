import { BadRequestException, Injectable } from '@nestjs/common';
import { SpikeItemDto } from './spike-item.dto';

@Injectable()
export class SpikeService {
  private nextId = 1;
  private readonly items: SpikeItemDto[] = [];

  list(): SpikeItemDto[] {
    return [...this.items];
  }

  create(message: string): SpikeItemDto {
    const trimmed = message.trim();
    if (!trimmed) {
      throw new BadRequestException('message must not be empty');
    }

    const item: SpikeItemDto = {
      id: this.nextId++,
      message: trimmed,
      createdAt: new Date().toISOString(),
    };
    this.items.push(item);
    return item;
  }
}