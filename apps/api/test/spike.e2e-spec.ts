import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from './../src/app.module';

describe('Spike (e2e)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('/spike/items (GET) returns empty list initially', () => {
    return request(app.getHttpServer())
      .get('/spike/items')
      .expect(200)
      .expect((res) => {
        expect(Array.isArray(res.body)).toBe(true);
        expect(res.body).toHaveLength(0);
      });
  });

  it('/spike/items (POST) creates item visible on GET', async () => {
    await request(app.getHttpServer())
      .post('/spike/items')
      .send({ message: 'hello spike' })
      .expect(201)
      .expect((res) => {
        expect(res.body).toMatchObject({
          id: 1,
          message: 'hello spike',
        });
        expect(typeof res.body.createdAt).toBe('string');
      });

    await request(app.getHttpServer())
      .get('/spike/items')
      .expect(200)
      .expect((res) => {
        expect(res.body).toHaveLength(1);
        expect(res.body[0].message).toBe('hello spike');
      });
  });
});