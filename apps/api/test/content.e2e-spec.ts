import { INestApplication } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import * as request from 'supertest';
import {
  editorialDayDetailResponseSchema,
  editorialProgramsListResponseSchema,
  editorialProgramResponseSchema,
  patchEditorialContentBlockResponseSchema,
  patchEditorialDayResponseSchema,
} from '@camino/schemas';
import { AppModule } from '../src/app.module';
import { MULADHARA_DAY_1_TITLE } from '../prisma/seed/muladhara-day-1';
import { MULADHARA_DAY_2_TITLE } from '../prisma/seed/muladhara-day-2';
import { MULADHARA_DAY_21_TITLE } from '../prisma/seed/muladhara-day-21';
import { SVADHISTHANA_DAY_2_TITLE } from '../prisma/seed/svadhisthana-day-2';
import { SVADHISTHANA_DAY_3_TITLE } from '../prisma/seed/svadhisthana-day-3';
import { SVADHISTHANA_DAY_4_TITLE } from '../prisma/seed/svadhisthana-day-4';
import { SVADHISTHANA_DAY_5_TITLE } from '../prisma/seed/svadhisthana-day-5';
import { SVADHISTHANA_DAY_6_TITLE } from '../prisma/seed/svadhisthana-day-6';
import { SVADHISTHANA_DAY_7_TITLE } from '../prisma/seed/svadhisthana-day-7';
import { SVADHISTHANA_DAY_8_TITLE } from '../prisma/seed/svadhisthana-day-8';
import { SVADHISTHANA_DAY_14_TITLE } from '../prisma/seed/svadhisthana-day-14';
import { SVADHISTHANA_DAY_15_TITLE } from '../prisma/seed/svadhisthana-day-15';
import { SVADHISTHANA_DAY_21_TITLE } from '../prisma/seed/svadhisthana-day-21';
import { EDITORIAL_PROGRAM_JOURNEY_SLUGS } from '@camino/contracts';
import {
  PLAN_B_DAY_1_ORDINAL,
  PLAN_B_PROGRAMS,
} from '../prisma/seed/plan-b-program-day-1';
import {
  EDITORIAL_FIXTURE_PROGRAM_SLUG,
  seedEditorialFixture,
  SVADHISTHANA_PROGRAM_SLUG,
} from '../prisma/seed';

const DEMO_MODALITY_SLUGS = ['principiante', 'medio', 'avanzado', 'experto'] as const;

describe('Content read API (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    await seedEditorialFixture();
  }, 120000);

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterEach(async () => {
    if (app) {
      await app.close();
    }
  });

  it('GET /content/programs returns published programs in journey order', async () => {
    const res = await request(app.getHttpServer()).get('/content/programs').expect(200);

    const parsed = editorialProgramsListResponseSchema.parse(res.body);
    expect(parsed.programs).toHaveLength(EDITORIAL_PROGRAM_JOURNEY_SLUGS.length);
    EDITORIAL_PROGRAM_JOURNEY_SLUGS.forEach((slug, index) => {
      expect(parsed.programs[index]?.slug).toBe(slug);
      expect(parsed.programs[index]?.journeyOrder).toBe(index + 1);
    });
    expect(parsed.programs[0]?.slug).toBe(EDITORIAL_FIXTURE_PROGRAM_SLUG);
    expect(parsed.programs[1]?.slug).toBe(SVADHISTHANA_PROGRAM_SLUG);
    for (let i = 1; i < parsed.programs.length; i++) {
      expect(parsed.programs[i]!.journeyOrder).toBeGreaterThan(parsed.programs[i - 1]!.journeyOrder);
    }
  });

  it('GET /content/programs/:slug/days/1 returns ≥1 modality for each journey program (DF-05-01)', async () => {
    for (const slug of EDITORIAL_PROGRAM_JOURNEY_SLUGS) {
      const res = await request(app.getHttpServer())
        .get(`/content/programs/${slug}/days/1`)
        .expect(200);
      const parsed = editorialDayDetailResponseSchema.parse(res.body);
      expect(parsed.modalities.length).toBeGreaterThanOrEqual(1);
      const hasBlock = parsed.modalities.some((m) => m.blocks.length > 0);
      expect(hasBlock).toBe(true);
    }
  });

  it('GET /content/programs/:slug returns Muladhara days 1–21', async () => {
    const slug = EDITORIAL_FIXTURE_PROGRAM_SLUG;
    const res = await request(app.getHttpServer()).get(`/content/programs/${slug}`).expect(200);

    const parsed = editorialProgramResponseSchema.parse(res.body);
    expect(parsed.slug).toBe(slug);
    expect(parsed.title).toBe('Muladhara');
    expect(parsed.description?.toLowerCase() ?? '').not.toContain('fixture');
    expect(parsed.days).toHaveLength(21);
    expect(parsed.days.map((d) => d.ordinal).sort((a, b) => a - b)).toEqual(
      Array.from({ length: 21 }, (_, i) => i + 1),
    );
    expect(parsed.days.find((d) => d.ordinal === 1)?.title).toBe(MULADHARA_DAY_1_TITLE);
    expect(parsed.days.find((d) => d.ordinal === 21)?.title).toBe(MULADHARA_DAY_21_TITLE);
  });

  it('GET /content/programs/:slug/days/:ordinal returns day-1 demo with four modalities', async () => {
    const slug = EDITORIAL_FIXTURE_PROGRAM_SLUG;
    const res = await request(app.getHttpServer())
      .get(`/content/programs/${slug}/days/1`)
      .expect(200);

    const parsed = editorialDayDetailResponseSchema.parse(res.body);
    expect(parsed.programSlug).toBe(slug);
    expect(parsed.ordinal).toBe(1);
    expect(parsed.title).toBe(MULADHARA_DAY_1_TITLE);
    expect(parsed.modalities).toHaveLength(4);

    for (const expectedSlug of DEMO_MODALITY_SLUGS) {
      expect(parsed.modalities.some((m) => m.slug === expectedSlug)).toBe(true);
    }

    const allBodies = parsed.modalities.flatMap((m) =>
      m.blocks.map((b) => `${b.title ?? ''} ${b.body ?? ''}`),
    );
    const corpus = allBodies.join(' ').toLowerCase();
    expect(corpus).not.toContain('placeholder');
    expect(corpus).not.toContain('fixture');

    const principiante = parsed.modalities.find((m) => m.slug === 'principiante');
    expect(principiante).toBeDefined();
    expect(principiante?.blocks.some((b) => b.kind === 'teaching')).toBe(true);
    expect(principiante?.blocks.some((b) => b.kind === 'practice')).toBe(true);
    expect(principiante?.blocks.some((b) => b.kind === 'affirmation')).toBe(true);
    const withMedia = principiante?.blocks.find((b) => b.mediaRefs.length > 0);
    expect(withMedia?.mediaRefs.some((r) => r.relativePath.includes('cover.jpg'))).toBe(true);
    expect(withMedia?.mediaRefs.some((r) => r.mediaType === 'audio')).toBe(true);
    expect(withMedia?.mediaRefs.some((r) => r.mediaType === 'video')).toBe(true);

    const medio = parsed.modalities.find((m) => m.slug === 'medio');
    expect(medio?.blocks.some((b) => b.kind === 'meditation')).toBe(true);
    expect(medio?.blocks.some((b) => b.kind === 'challenge')).toBe(true);

    const avanzado = parsed.modalities.find((m) => m.slug === 'avanzado');
    expect(avanzado?.blocks.some((b) => b.kind === 'teaching')).toBe(true);
    expect(avanzado?.blocks.some((b) => b.kind === 'meditation')).toBe(true);

    const experto = parsed.modalities.find((m) => m.slug === 'experto');
    expect(experto?.blocks.some((b) => b.kind === 'challenge')).toBe(true);
    expect(
      experto?.blocks.some((b) => b.body?.includes('YO SOY presencia, estabilidad y confianza')),
    ).toBe(true);
  });

  it('GET Muladhara day 2 uses shared-on-principiante layout', async () => {
    const res = await request(app.getHttpServer())
      .get(`/content/programs/${EDITORIAL_FIXTURE_PROGRAM_SLUG}/days/2`)
      .expect(200);

    const parsed = editorialDayDetailResponseSchema.parse(res.body);
    expect(parsed.title).toBe(MULADHARA_DAY_2_TITLE);
    expect(parsed.modalities).toHaveLength(4);
    const principiante = parsed.modalities.find((m) => m.slug === 'principiante');
    expect(principiante?.blocks.some((b) => b.kind === 'teaching')).toBe(true);
    expect(principiante?.blocks.some((b) => b.kind === 'affirmation')).toBe(true);
    expect(principiante?.blocks.some((b) => b.title === 'Diario de conciencia')).toBe(true);
    const medio = parsed.modalities.find((m) => m.slug === 'medio');
    expect(medio?.blocks.every((b) => b.kind === 'practice' || b.kind === 'meditation')).toBe(
      true,
    );
  });

  it('GET Muladhara day 21 includes expert extra challenge text', async () => {
    const res = await request(app.getHttpServer())
      .get(`/content/programs/${EDITORIAL_FIXTURE_PROGRAM_SLUG}/days/21`)
      .expect(200);

    const parsed = editorialDayDetailResponseSchema.parse(res.body);
    expect(parsed.title).toBe(MULADHARA_DAY_21_TITLE);
    const experto = parsed.modalities.find((m) => m.slug === 'experto');
    const corpus = (experto?.blocks ?? []).map((b) => b.body ?? '').join(' ');
    expect(corpus).toContain('Plantar un árbol');
    const principiante = parsed.modalities.find((m) => m.slug === 'principiante');
    const shared = (principiante?.blocks ?? []).map((b) => b.body ?? '').join(' ');
    expect(shared).toContain('Svadhisthana');
  });

  const manipuraPlanB = PLAN_B_PROGRAMS.find((p) => p.slug === 'manipura');
  if (!manipuraPlanB) {
    throw new Error('manipura Plan B fixture missing from PLAN_B_PROGRAMS');
  }

  it('GET /content/programs/manipura returns single Plan B day 1 (DF-05-03)', async () => {
    const res = await request(app.getHttpServer())
      .get('/content/programs/manipura')
      .expect(200);

    const parsed = editorialProgramResponseSchema.parse(res.body);
    expect(parsed.slug).toBe('manipura');
    expect(parsed.days).toHaveLength(1);
    expect(parsed.days[0]?.ordinal).toBe(PLAN_B_DAY_1_ORDINAL);
    expect(parsed.days[0]?.title).toBe(manipuraPlanB.dayTitle);
  });

  it('GET manipura day 1 exposes [editorial-pending] Plan B markers', async () => {
    const res = await request(app.getHttpServer())
      .get('/content/programs/manipura/days/1')
      .expect(200);

    const parsed = editorialDayDetailResponseSchema.parse(res.body);
    expect(parsed.ordinal).toBe(PLAN_B_DAY_1_ORDINAL);
    expect(parsed.title).toBe(manipuraPlanB.dayTitle);
    const principiante = parsed.modalities.find((m) => m.slug === 'principiante');
    expect(principiante).toBeDefined();
    const corpus = (principiante?.blocks ?? [])
      .map((b) => `${b.title ?? ''} ${b.body ?? ''}`)
      .join(' ');
    expect(corpus).toContain('[editorial-pending]');
    expect(corpus).toContain('Manipura');
  });

  it('GET /content/programs/svadhisthana returns days 1–21', async () => {
    const res = await request(app.getHttpServer())
      .get(`/content/programs/${SVADHISTHANA_PROGRAM_SLUG}`)
      .expect(200);

    const parsed = editorialProgramResponseSchema.parse(res.body);
    expect(parsed.slug).toBe(SVADHISTHANA_PROGRAM_SLUG);
    expect(parsed.days).toHaveLength(21);
    expect(parsed.days.map((d) => d.ordinal).sort((a, b) => a - b)).toEqual(
      Array.from({ length: 21 }, (_, i) => i + 1),
    );
    expect(parsed.days.find((d) => d.ordinal === 7)?.title).toBe(SVADHISTHANA_DAY_7_TITLE);
    expect(parsed.days.find((d) => d.ordinal === 14)?.title).toBe(SVADHISTHANA_DAY_14_TITLE);
    expect(parsed.days.find((d) => d.ordinal === 21)?.title).toBe(SVADHISTHANA_DAY_21_TITLE);
  });

  it('GET svadhisthana day 15 opens Integrar with Katha Upanishad', async () => {
    const res = await request(app.getHttpServer())
      .get(`/content/programs/${SVADHISTHANA_PROGRAM_SLUG}/days/15`)
      .expect(200);

    const parsed = editorialDayDetailResponseSchema.parse(res.body);
    expect(parsed.title).toBe(SVADHISTHANA_DAY_15_TITLE);
    const principiante = parsed.modalities.find((m) => m.slug === 'principiante');
    const corpus = (principiante?.blocks ?? [])
      .map((b) => b.body ?? '')
      .join(' ');
    expect(corpus).toContain('Etapa Integrar');
    expect(corpus).toContain('Katha Upanishad');
    expect(parsed.title).toContain('coherencia');
  });

  it('GET svadhisthana day 21 closes program with Manipura and expert final challenge', async () => {
    const res = await request(app.getHttpServer())
      .get(`/content/programs/${SVADHISTHANA_PROGRAM_SLUG}/days/21`)
      .expect(200);

    const parsed = editorialDayDetailResponseSchema.parse(res.body);
    expect(parsed.title).toBe(SVADHISTHANA_DAY_21_TITLE);
    const principiante = parsed.modalities.find((m) => m.slug === 'principiante');
    const shared = (principiante?.blocks ?? [])
      .map((b) => b.body ?? '')
      .join(' ');
    expect(shared).toContain('Cierre del programa Svadhisthana');
    expect(shared).toContain('Manipura');
    expect(shared).toContain('concluye el programa de Svadhisthana');
    const experto = parsed.modalities.find((m) => m.slug === 'experto');
    const finalChallenge = experto?.blocks.find(
      (b) => b.kind === 'challenge' && b.title?.includes('Dar forma a lo que llevas dentro'),
    );
    expect(finalChallenge).toBeDefined();
    expect(finalChallenge?.body).toContain('60 y 90 minutos');
    const medio = parsed.modalities.find((m) => m.slug === 'medio');
    expect(
      medio?.blocks.some(
        (b) => b.kind === 'challenge' && b.title?.includes('Dar forma a lo que llevas dentro'),
      ),
    ).toBe(false);
  });

  it('GET svadhisthana day 8 returns patterns and Epicteto', async () => {
    const res = await request(app.getHttpServer())
      .get(`/content/programs/${SVADHISTHANA_PROGRAM_SLUG}/days/8`)
      .expect(200);

    const parsed = editorialDayDetailResponseSchema.parse(res.body);
    expect(parsed.title).toBe(SVADHISTHANA_DAY_8_TITLE);
    expect(parsed.modalities).toHaveLength(4);
    const principiante = parsed.modalities.find((m) => m.slug === 'principiante');
    const corpus = (principiante?.blocks ?? [])
      .map((b) => b.body ?? '')
      .join(' ');
    expect(corpus.match(/Epicteto|patrón/i)).toBeTruthy();
    const medio = parsed.modalities.find((m) => m.slug === 'medio');
    expect(medio?.blocks.every((b) => b.kind === 'practice' || b.kind === 'meditation')).toBe(
      true,
    );
  });

  it('GET svadhisthana day 14 closes Comprender y transformar stage', async () => {
    const res = await request(app.getHttpServer())
      .get(`/content/programs/${SVADHISTHANA_PROGRAM_SLUG}/days/14`)
      .expect(200);

    const parsed = editorialDayDetailResponseSchema.parse(res.body);
    expect(parsed.title).toBe(SVADHISTHANA_DAY_14_TITLE);
    expect(parsed.modalities).toHaveLength(4);
    const principiante = parsed.modalities.find((m) => m.slug === 'principiante');
    const corpus = (principiante?.blocks ?? [])
      .map((b) => b.body ?? '')
      .join(' ');
    expect(corpus).toContain('Cierre de la segunda etapa');
    expect(corpus).toContain('cerramos la segunda etapa');
    expect(corpus).toContain('Bhagavad Gita');
  });

  it('GET svadhisthana day 7 returns stage closure and week learning reto', async () => {
    const res = await request(app.getHttpServer())
      .get(`/content/programs/${SVADHISTHANA_PROGRAM_SLUG}/days/7`)
      .expect(200);

    const parsed = editorialDayDetailResponseSchema.parse(res.body);
    expect(parsed.title).toBe(SVADHISTHANA_DAY_7_TITLE);
    const principiante = parsed.modalities.find((m) => m.slug === 'principiante');
    const corpus = (principiante?.blocks ?? [])
      .map((b) => b.body ?? '')
      .join(' ');
    expect(corpus).toContain('Satipaṭṭhāna');
    expect(corpus).toContain('Mayer');
    expect(corpus).toContain('Has terminado la primera etapa: Reconocer');
    const reto = principiante?.blocks.find((b) => b.kind === 'challenge');
    expect(reto?.title).toContain('Aplicar conscientemente un aprendizaje');
  });

  it('GET svadhisthana day 1 uses shared-on-principiante layout', async () => {
    const res = await request(app.getHttpServer())
      .get(`/content/programs/${SVADHISTHANA_PROGRAM_SLUG}/days/1`)
      .expect(200);

    const parsed = editorialDayDetailResponseSchema.parse(res.body);
    const medio = parsed.modalities.find((m) => m.slug === 'medio');
    expect(medio?.blocks.every((b) => b.kind === 'practice' || b.kind === 'meditation')).toBe(
      true,
    );
  });

  it('GET svadhisthana day 2 returns Satipaṭṭhāna reto acceptance', async () => {
    const res = await request(app.getHttpServer())
      .get(`/content/programs/${SVADHISTHANA_PROGRAM_SLUG}/days/2`)
      .expect(200);

    const parsed = editorialDayDetailResponseSchema.parse(res.body);
    expect(parsed.title).toBe(SVADHISTHANA_DAY_2_TITLE);
    const principiante = parsed.modalities.find((m) => m.slug === 'principiante');
    const corpus = (principiante?.blocks ?? [])
      .map((b) => b.body ?? '')
      .join(' ');
    expect(corpus).toContain('Satipaṭṭhāna');
    expect(corpus).toContain('Séneca');
    const reto = principiante?.blocks.find((b) => b.kind === 'challenge');
    expect(reto?.title).toContain('Una pausa antes de rechazar');
  });

  it('GET svadhisthana day 6 returns vulnerability and need reto', async () => {
    const res = await request(app.getHttpServer())
      .get(`/content/programs/${SVADHISTHANA_PROGRAM_SLUG}/days/6`)
      .expect(200);

    const parsed = editorialDayDetailResponseSchema.parse(res.body);
    expect(parsed.title).toBe(SVADHISTHANA_DAY_6_TITLE);
    const principiante = parsed.modalities.find((m) => m.slug === 'principiante');
    const corpus = (principiante?.blocks ?? [])
      .map((b) => b.body ?? '')
      .join(' ');
    expect(corpus).toContain('Tao Te Ching');
    expect(corpus).toContain('Brené Brown');
    const reto = principiante?.blocks.find((b) => b.kind === 'challenge');
    expect(reto?.title).toContain('Reconocer una necesidad');
  });

  it('GET svadhisthana day 5 returns five steps and pause reto', async () => {
    const res = await request(app.getHttpServer())
      .get(`/content/programs/${SVADHISTHANA_PROGRAM_SLUG}/days/5`)
      .expect(200);

    const parsed = editorialDayDetailResponseSchema.parse(res.body);
    expect(parsed.title).toBe(SVADHISTHANA_DAY_5_TITLE);
    const principiante = parsed.modalities.find((m) => m.slug === 'principiante');
    const corpus = (principiante?.blocks ?? [])
      .map((b) => b.body ?? '')
      .join(' ');
    expect(corpus).toContain('Patañjali');
    expect(corpus).toContain('cinco pasos');
    const reto = principiante?.blocks.find((b) => b.kind === 'challenge');
    expect(reto?.title).toContain('pausa consciente');
  });

  it('GET svadhisthana day 4 returns Santiago and conscious expression reto', async () => {
    const res = await request(app.getHttpServer())
      .get(`/content/programs/${SVADHISTHANA_PROGRAM_SLUG}/days/4`)
      .expect(200);

    const parsed = editorialDayDetailResponseSchema.parse(res.body);
    expect(parsed.title).toBe(SVADHISTHANA_DAY_4_TITLE);
    const principiante = parsed.modalities.find((m) => m.slug === 'principiante');
    const corpus = (principiante?.blocks ?? [])
      .map((b) => b.body ?? '')
      .join(' ');
    expect(corpus).toContain('Santiago 1:19');
    expect(corpus).toContain('Gross');
    const reto = principiante?.blocks.find((b) => b.kind === 'challenge');
    expect(reto?.title).toContain('Expresar una emoción');
  });

  it('GET svadhisthana day 3 returns day content with shared layout', async () => {
    const res = await request(app.getHttpServer())
      .get(`/content/programs/${SVADHISTHANA_PROGRAM_SLUG}/days/3`)
      .expect(200);

    const parsed = editorialDayDetailResponseSchema.parse(res.body);
    expect(parsed.title).toBe(SVADHISTHANA_DAY_3_TITLE);
    const principiante = parsed.modalities.find((m) => m.slug === 'principiante');
    const corpus = (principiante?.blocks ?? [])
      .map((b) => b.body ?? '')
      .join(' ');
    expect(corpus).toContain('Aristóteles');
    expect(corpus).toContain('Lazarus');
    const reto = principiante?.blocks.find((b) => b.kind === 'challenge');
    expect(reto?.title).toContain('Distinguir los hechos');
  });

  it('GET unknown program returns 404', () => {
    return request(app.getHttpServer()).get('/content/programs/unknown-program').expect(404);
  });

  it('PATCH /content/blocks/:id updates body and GET reflects change', async () => {
    const dayRes = await request(app.getHttpServer())
      .get(`/content/programs/${EDITORIAL_FIXTURE_PROGRAM_SLUG}/days/2`)
      .expect(200);

    const day = editorialDayDetailResponseSchema.parse(dayRes.body);
    const blockId = day.modalities[0]?.blocks[0]?.id;
    expect(blockId).toBeDefined();

    const marker = `[e2e-patch-${Date.now()}]`;
    const patchedBody = `Cuerpo actualizado ${marker}`;
    const patchRes = await request(app.getHttpServer())
      .patch(`/content/blocks/${blockId}`)
      .send({ body: patchedBody })
      .expect(200);

    const patched = patchEditorialContentBlockResponseSchema.parse(patchRes.body);
    expect(patched.id).toBe(blockId);
    expect(patched.body).toBe(patchedBody);

    const afterRes = await request(app.getHttpServer())
      .get(`/content/programs/${EDITORIAL_FIXTURE_PROGRAM_SLUG}/days/2`)
      .expect(200);

    const after = editorialDayDetailResponseSchema.parse(afterRes.body);
    const found = after.modalities.flatMap((m) => m.blocks).find((b) => b.id === blockId);
    expect(found?.body).toBe(patchedBody);
  });

  it('PATCH /content/programs/:slug/days/:ordinal updates day title', async () => {
    const marker = `[e2e-day-title-${Date.now()}]`;
    const newTitle = `Título e2e ${marker}`;

    const patchRes = await request(app.getHttpServer())
      .patch(`/content/programs/${EDITORIAL_FIXTURE_PROGRAM_SLUG}/days/2`)
      .send({ title: newTitle })
      .expect(200);

    const patched = patchEditorialDayResponseSchema.parse(patchRes.body);
    expect(patched.programSlug).toBe(EDITORIAL_FIXTURE_PROGRAM_SLUG);
    expect(patched.ordinal).toBe(2);
    expect(patched.title).toBe(newTitle);

    const getRes = await request(app.getHttpServer())
      .get(`/content/programs/${EDITORIAL_FIXTURE_PROGRAM_SLUG}/days/2`)
      .expect(200);

    const day = editorialDayDetailResponseSchema.parse(getRes.body);
    expect(day.title).toBe(newTitle);
  });
});