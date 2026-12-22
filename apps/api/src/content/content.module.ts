import { Module } from '@nestjs/common';
import { ContentController } from './content.controller';
import { ContentService } from './content.service';
import { EditorialAdminController } from './editorial-admin.controller';
import { EditorialWriteGuard } from './editorial-write.guard';

@Module({
  controllers: [ContentController, EditorialAdminController],
  providers: [ContentService, EditorialWriteGuard],
})
export class ContentModule {}