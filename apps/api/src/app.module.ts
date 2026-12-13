import { Module } from '@nestjs/common';
import { AppConfigModule } from './config/config.module';
import { HealthModule } from './health/health.module';
import { PrismaModule } from './prisma/prisma.module';
import { ContentModule } from './content/content.module';
import { SpikeModule } from './spike/spike.module';

@Module({
  imports: [AppConfigModule, PrismaModule, HealthModule, SpikeModule, ContentModule],
})
export class AppModule {}