import { Test, TestingModule } from '@nestjs/testing';
import { NestExpressApplication } from '@nestjs/platform-express';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';
import { configureCors } from '../src/cors/configure-cors';

describe('CORS (e2e)', () => {
  let app: NestExpressApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication<NestExpressApplication>();
    configureCors(app);
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('reflects localhost Origin for GET /spike/items', () => {
    return request(app.getHttpServer())
      .get('/spike/items')
      .set('Origin', 'http://localhost:8081')
      .expect(200)
      .expect('Access-Control-Allow-Origin', 'http://localhost:8081');
  });
});