/**
 * Svadhisthana (programa 2) — día 9 editorial seed.
 * Ficha técnica cliente · etapa Comprender y transformar · DOC-03.2.
 */
import {
  EditorialBlockKind,
  EditorialModalitySlug,
  Prisma,
} from '@prisma/client';

export const SVADHISTHANA_DAY_9_TITLE =
  'Comprender nuestros deseos: descubrir qué nos mueve';

export const SVADHISTHANA_DAY_9_ORDINAL = 9;

type ModalityCreate = Prisma.EditorialDayModalityCreateWithoutDayInput;
type BlockCreate = Prisma.EditorialContentBlockCreateWithoutModalityInput;

const AFFIRMATION_YO_SOY = `YO SOY CONCIENCIA Y LIBERTAD PARA ELEGIR.

Reconozco mis deseos y comprendo aquello que me mueve. Aprendo a distinguir lo que necesito, lo que deseo y lo que simplemente me impulsa. No tengo que satisfacer cada deseo que aparece. Puedo escucharme, reconocer mis valores y elegir con mayor conciencia el camino que quiero seguir.`;

function sharedBlocks(): BlockCreate[] {
  return [
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 0,
      title: 'Programa 2 · Svadhisthana',
      body: `Chakra sacro (segundo chakra), tradicionalmente asociado al elemento agua.

Día 9 de 21 · Etapa Comprender y transformar (días 8–14).`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 1,
      title: 'Etapa · Comprender y transformar',
      body: `En la etapa Comprender y transformar (días 8–14) profundizamos en los mecanismos que influyen en nuestra vida emocional. Ayer trabajamos los patrones; hoy orientamos la atención hacia los deseos y las motivaciones que nos impulsan.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 2,
      title: 'Tema central',
      body: 'Los deseos y las motivaciones: reconocer qué buscamos, qué nos impulsa y qué importancia tienen nuestros deseos en la manera de vivir.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 3,
      title: 'Objetivo del día',
      body: 'Aprender a distinguir entre deseos, necesidades e impulsos, y comprender qué motivaciones pueden estar detrás de algunas de nuestras decisiones.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 4,
      title: 'Idea central',
      body: 'No todos nuestros deseos nacen del mismo lugar ni nos conducen hacia el mismo destino. Comprender qué nos mueve nos ayuda a elegir con mayor conciencia.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 5,
      title: 'Enseñanza central',
      body: `Desear forma parte de la experiencia humana. Deseamos aprender, compartir, disfrutar, crear, amar y alcanzar objetivos.

Sin embargo, no todos los deseos responden a las mismas motivaciones.

A veces deseamos algo porque realmente tiene valor para nosotros. Otras veces buscamos aprobación, seguridad, reconocimiento o una satisfacción inmediata.

También es importante distinguir tres aspectos:

- Necesidad: algo importante para nuestro bienestar, aunque no siempre seamos conscientes de ello.
- Deseo: aquello que queremos experimentar, conseguir o alcanzar.
- Impulso: una inclinación inmediata a actuar, que puede aparecer sin haber reflexionado sobre sus consecuencias.

Estos elementos pueden relacionarse, pero no son equivalentes.

Por ejemplo, podemos necesitar descanso, desear comprar algo para sentirnos mejor y experimentar el impulso de hacerlo inmediatamente. Reconocer estas diferencias nos permite comprender mejor nuestras decisiones.

No se trata de eliminar los deseos ni de considerarlos negativos. Se trata de descubrir cuáles expresan algo valioso para nosotros y cuáles conviene observar antes de actuar.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 6,
      title: 'Enseñanzas filosóficas',
      body: `Primera enseñanza: Filosofía griega — Platón.

En El banquete (201d–212c), Platón presenta el amor como una forma de deseo que puede orientarse hacia la belleza y el bien.

El diálogo permite reflexionar sobre cómo nuestros deseos pueden transformarse y dirigirse hacia aquello que consideramos valioso.

No debemos interpretar el texto como una clasificación psicológica moderna de las motivaciones, sino como una reflexión filosófica sobre la naturaleza y la orientación del deseo.`,
    },
    {
      kind: EditorialBlockKind.affirmation,
      sortOrder: 7,
      title: 'Afirmación diaria — YO SOY',
      body: AFFIRMATION_YO_SOY,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 8,
      title: 'Diario de conciencia',
      body: `Las respuestas se guardan en tu diario personal (Programa 2, Día 9).

1. ¿Qué deseo he observado hoy?
2. ¿Qué espero conseguir o experimentar a través de él?
3. ¿Qué necesidad o motivación podría estar relacionada?
4. ¿Este deseo nace principalmente de una elección propia o está condicionado por expectativas externas?

Las preguntas son comunes a los cuatro niveles. La profundidad de las respuestas dependerá del nivel elegido.`,
    },
    {
      kind: EditorialBlockKind.challenge,
      sortOrder: 9,
      title: 'Reto de integración — Una pausa entre el deseo y la acción',
      body: `Durante el día, identifica un deseo o impulso cotidiano.

Antes de actuar, haz una pequeña pausa y pregúntate:

¿Qué estoy buscando realmente con esto?

Después, decide libremente si quieres satisfacer ese deseo, aplazarlo o dejarlo pasar.

No se trata de negarte el placer ni de controlar todos tus impulsos. Se trata de introducir un instante de conciencia entre el deseo y la acción.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 10,
      title: 'Integración y mensaje de cierre',
      body: `Nuestros deseos forman parte de nuestra humanidad. No necesitamos luchar contra ellos ni satisfacerlos todos.

Cuando comprendemos qué nos mueve, empezamos a elegir con mayor libertad.

La conciencia no elimina el deseo: nos ayuda a relacionarnos con él de una manera más equilibrada.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 11,
      title: 'Referencias y fuentes',
      body: `- Platón: El banquete, 201d–212c. Reflexión filosófica sobre Eros, el deseo y la orientación hacia la belleza y el bien.
- Edward L. Deci y Richard M. Ryan: “The ‘What’ and ‘Why’ of Goal Pursuits: Human Needs and the Self-Determination of Behavior” (2000), Psychological Inquiry, 11(4), 227–268. Investigación teórica sobre motivación y autodeterminación.

Nota: Las enseñanzas se presentan con finalidad educativa y de autoconocimiento. No constituyen una evaluación psicológica ni una intervención clínica.`,
    },
  ];
}

export function buildSvadhisthanaDay9ModalitiesCreate(): ModalityCreate[] {
  return [principiante(), medio(), avanzado(), experto()];
}

function principiante(): ModalityCreate {
  return {
    slug: EditorialModalitySlug.principiante,
    title: 'Principiante',
    blocks: {
      create: [
        ...sharedBlocks(),
        {
          kind: EditorialBlockKind.practice,
          sortOrder: 20,
          title: 'Práctica — 5 minutos',
          body: `Duración total: 5 minutos.

Objetivo: Aprender a distinguir entre deseos, necesidades e impulsos, y comprender qué motivaciones pueden estar detrás de algunas de nuestras decisiones.

Piensa en algo que deseas conseguir o experimentar actualmente.

Pregúntate:

- ¿Por qué lo deseo?
- ¿Qué espero sentir cuando lo consiga?
- ¿Es algo verdaderamente importante para mí?

No necesitas encontrar una respuesta perfecta. Simplemente observa qué hay detrás de ese deseo.

No es necesario cerrar los ojos ni realizar una meditación formal.`,
        },
      ],
    },
  };
}

function medio(): ModalityCreate {
  return {
    slug: EditorialModalitySlug.medio,
    title: 'Medio',
    blocks: {
      create: [
        {
          kind: EditorialBlockKind.practice,
          sortOrder: 0,
          title: 'Práctica — 10 minutos',
          body: `Duración total: 10 minutos.

Objetivo: Aprender a distinguir entre deseos, necesidades e impulsos, y comprender qué motivaciones pueden estar detrás de algunas de nuestras decisiones.

Comprensión · 3 minutos

Lee la enseñanza central y diferencia necesidad, deseo e impulso.

Ejercicio · 5 minutos

Escoge dos deseos actuales.

Para cada uno, escribe:

- Qué deseas.
- Qué esperas obtener.
- Qué motivación podría estar detrás.
- Si ese deseo está relacionado con algo importante para ti o con una satisfacción inmediata.

Meditación · 2 minutos

Cierra los ojos y observa qué deseas en este momento. No intentes eliminarlo ni satisfacerlo. Permite que esté presente y reconoce que puedes observar un deseo sin tener que actuar inmediatamente.`,
        },
        {
          kind: EditorialBlockKind.meditation,
          sortOrder: 1,
          title: 'Meditación guiada — 2 minutos',
          body: `Audio de meditación (2 min) — pendiente de entrega editorial.`,
        },
      ],
    },
  };
}

function avanzado(): ModalityCreate {
  return {
    slug: EditorialModalitySlug.avanzado,
    title: 'Avanzado',
    blocks: {
      create: [
        {
          kind: EditorialBlockKind.practice,
          sortOrder: 0,
          title: 'Práctica — 20 minutos',
          body: `Duración total: 20 minutos.

Objetivo: Aprender a distinguir entre deseos, necesidades e impulsos, y comprender qué motivaciones pueden estar detrás de algunas de nuestras decisiones.

Enseñanza · 5 minutos

Profundiza en la diferencia entre deseos, necesidades, impulsos y motivaciones. Reflexiona sobre cómo la aprobación, las expectativas externas y los valores personales pueden influir en nuestras elecciones.

Investigación personal · 8 minutos

Escoge un objetivo importante de tu vida y examina:

- ¿Qué me impulsa a perseguirlo?
- ¿Qué parte nace de una elección personal?
- ¿Qué parte puede estar relacionada con expectativas ajenas?
- ¿Qué espero obtener realmente?
- ¿Sigue teniendo sentido para mí?

No presupongas que una motivación externa invalida tu objetivo.

Meditación · 5 minutos

Observa los deseos y las expectativas que aparecen en tu mente. Permite que estén presentes sin obedecerlos automáticamente. Vuelve tranquilamente a la respiración.

Integración escrita · 2 minutos

Escribe qué has comprendido sobre uno de tus deseos y su motivación.`,
        },
        {
          kind: EditorialBlockKind.meditation,
          sortOrder: 1,
          title: 'Meditación guiada — 5 minutos',
          body: `Audio de meditación (5 min) — pendiente de entrega editorial.`,
        },
      ],
    },
  };
}

function experto(): ModalityCreate {
  return {
    slug: EditorialModalitySlug.experto,
    title: 'Experto',
    blocks: {
      create: [
        {
          kind: EditorialBlockKind.practice,
          sortOrder: 0,
          title: 'Práctica — 25–30 minutos',
          body: `Duración total: 25–30 minutos.

Objetivo: Aprender a distinguir entre deseos, necesidades e impulsos, y comprender qué motivaciones pueden estar detrás de algunas de nuestras decisiones.

Estudio y contemplación filosófica · 5 minutos

Estudia las reflexiones de Platón sobre el deseo y las aportaciones de Deci y Ryan sobre la motivación y la autodeterminación.

Contempla esta pregunta: ¿Qué diferencia existe entre perseguir algo porque lo deseo y elegirlo porque reconozco su valor?

Autoindagación e integración escrita · 5–10 minutos

Examina con honestidad:

- ¿Qué deseos ocupan actualmente un lugar importante en mi vida?
- ¿Qué busco realmente a través de ellos?
- ¿Cuáles están relacionados con mis valores?
- ¿Cuáles pueden estar condicionados por la comparación, la aprobación o las expectativas externas?
- ¿Qué deseos quiero cultivar conscientemente?
- ¿Qué deseos puedo observar sin necesidad de satisfacerlos?

Registra tus conclusiones sin juzgarte ni intentar eliminar tus aspiraciones.`,
        },
        {
          kind: EditorialBlockKind.meditation,
          sortOrder: 1,
          title: 'Meditación guiada — 15 minutos',
          body: `Permanece en silencio observando los deseos que aparecen y desaparecen. Reconoce su presencia sin aferrarte a ellos ni rechazarlos. Descansa en la capacidad de observar antes de elegir cómo actuar.

Audio (15 min) — pendiente de entrega editorial.`,
        },
      ],
    },
  };
}
