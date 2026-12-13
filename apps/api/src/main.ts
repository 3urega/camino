import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { configureCors } from './cors/configure-cors';
import { configureMediaStatic } from './media/configure-media-static';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  configureCors(app);
  configureMediaStatic(app);

  const config = new DocumentBuilder()
    .setTitle('Camino API')
    .setDescription('Backend API for Camino de Conciencia')
    .setVersion('0.1.0')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document);

  const port = Number(process.env.API_PORT ?? process.env.PORT ?? 3000);
  const host = process.env.API_HOST ?? '0.0.0.0';
  await app.listen(port, host);
}
bootstrap();