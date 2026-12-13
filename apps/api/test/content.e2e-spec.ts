import { INestApplication } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import * as request from 'supertest';
import { editorialDayDetailResponseSchema, editorialProgramResponseSchema } from '@camino/schemas';
import { AppModule } from '../src/app.module';
import { EDITORIAL_FIXTURE_PROGRAM_SLUG, seedEditorialFixture } from '../prisma/seed';

describe('Content read API (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    await seedEditorialFixture();
  });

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

  it('GET /content/programs/:slug returns seeded program', async () => {
    const slug = EDITORIAL_FIXTURE_PROGRAM_SLUG;
    const res = await request(app.getHttpServer()).get(`/content/programs/${slug}`).expect(200);

    const parsed = editorialProgramResponseSchema.parse(res.body);
    expect(parsed.slug).toBe(slug);
    expect(parsed.days).toHaveLength(1);
    expect(parsed.days[0]?.ordinal).toBe(1);
  });

  it('GET /content/programs/:slug/days/:ordinal returns day with modalities and media', async () => {
    const slug = EDITORIAL_FIXTURE_PROGRAM_SLUG;
    const res = await request(app.getHttpServer())
      .get(`/content/programs/${slug}/days/1`)
      .expect(200);

    const parsed = editorialDayDetailResponseSchema.parse(res.body);
    expect(parsed.programSlug).toBe(slug);
    expect(parsed.modalities.length).toBeGreaterThanOrEqual(2);

    const principiante = parsed.modalities.find((m) => m.slug === 'principiante');
    expect(principiante).toBeDefined();
    const withMedia = principiante?.blocks.find((b) => b.mediaRefs.length > 0);
    expect(withMedia?.mediaRefs.some((r) => r.relativePath.includes('cover.jpg'))).toBe(true);
  });

  it('GET unknown program returns 404', () => {
    return request(app.getHttpServer()).get('/content/programs/unknown-program').expect(404);
  });
});