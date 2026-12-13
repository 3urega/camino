import { NestExpressApplication } from '@nestjs/platform-express';
import { Test, TestingModule } from '@nestjs/testing';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';
import { configureMediaStatic } from '../src/media/configure-media-static';

const FIXTURE_PATHS = [
  '/media/muladhara/01/principiante/image/v1/cover.jpg',
  '/media/muladhara/01/principiante/audio/v1/intro.mp3',
  '/media/muladhara/01/principiante/video/v1/sample.mp4',
] as const;

describe('Media static (e2e)', () => {
  let app: NestExpressApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication<NestExpressApplication>();
    configureMediaStatic(app);
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it.each(FIXTURE_PATHS)('serves %s', (path) => {
    return request(app.getHttpServer()).get(path).expect(200);
  });
});