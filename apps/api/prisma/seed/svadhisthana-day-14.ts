/**
 * Svadhisthana (programa 2) — día 14 editorial seed.
 * Ficha técnica cliente · etapa Comprender y transformar · DOC-03.2.
 */
import {
  EditorialBlockKind,
  EditorialModalitySlug,
  Prisma,
} from '@prisma/client';

export const SVADHISTHANA_DAY_14_TITLE =
  'Integrar nuestro mundo emocional: vivir con mayor equilibrio y conciencia';

export const SVADHISTHANA_DAY_14_ORDINAL = 14;

type ModalityCreate = Prisma.EditorialDayModalityCreateWithoutDayInput;
type BlockCreate = Prisma.EditorialContentBlockCreateWithoutModalityInput;

const AFFIRMATION_YO_SOY = `YO SOY EQUILIBRIO, CONCIENCIA Y FLUIDEZ.

Integro lo que he aprendido y me permito seguir creciendo. Reconozco mis emociones, comprendo mis deseos y aprendo a disfrutar de la vida con conciencia. Me abro a los cambios, cultivo mi creatividad y construyo relaciones desde el respeto y el cuidado. No necesito hacerlo todo perfectamente. Puedo avanzar con equilibrio, libertad y confianza.`;

function sharedBlocks(): BlockCreate[] {
  return [
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 0,
      title: 'Programa 2 · Svadhisthana',
      body: `Chakra sacro (segundo chakra), tradicionalmente asociado al elemento agua.

Día 14 de 21 · Etapa Comprender y transformar · Cierre de la segunda etapa.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 1,
      title: 'Etapa · Comprender y transformar',
      body: `Hoy cerramos la etapa Comprender y transformar (días 8–14). Reunimos los aprendizajes de esta segunda semana y elegimos cómo llevarlos a la vida cotidiana con equilibrio y conciencia.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 2,
      title: 'Tema central',
      body: 'La integración emocional: reunir los aprendizajes de esta segunda etapa y aplicarlos de manera equilibrada en nuestra vida cotidiana.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 3,
      title: 'Objetivo del día',
      body: 'Reconocer lo aprendido durante los días 8–13 y elegir una práctica concreta que ayude a mantener una relación más consciente con nuestras emociones, deseos, disfrute, creatividad, cambios y relaciones.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 4,
      title: 'Idea central',
      body: 'El autoconocimiento adquiere sentido cuando podemos llevar lo que comprendemos a nuestra vida cotidiana, sin convertirlo en una exigencia ni intentar controlarlo todo.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 5,
      title: 'Enseñanza central',
      body: `Durante esta etapa hemos explorado diferentes aspectos de nuestro mundo interior y de nuestra relación con la vida.

Hemos aprendido a reconocer patrones emocionales, comprender nuestros deseos, disfrutar de experiencias sencillas, explorar nuestra creatividad, adaptarnos a los cambios y cuidar nuestras relaciones.

Todos estos aspectos están relacionados.

Nuestras emociones influyen en lo que deseamos. Nuestros deseos pueden orientar nuestras decisiones. La manera de disfrutar, crear, adaptarnos y relacionarnos también forma parte de cómo vivimos nuestra experiencia.

Integrar estos aprendizajes no significa tener todas las emociones bajo control ni comportarnos siempre de manera equilibrada.

Significa desarrollar una relación más consciente con lo que sentimos y hacemos.

Podemos resumir esta integración en cinco capacidades:

- Reconocer: observar lo que sentimos sin juzgarnos.
- Comprender: descubrir qué puede influir en nuestras emociones y decisiones.
- Elegir: distinguir entre un impulso y una respuesta consciente.
- Adaptarnos: encontrar alternativas cuando cambian las circunstancias.
- Relacionarnos: cuidar nuestros vínculos sin olvidarnos de nosotros mismos.

No necesitamos practicar todo a la vez. El verdadero progreso consiste en llevar una pequeña parte de lo aprendido a nuestra vida cotidiana y permitir que se convierta, poco a poco, en una forma más consciente de vivir.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 6,
      title: 'Enseñanzas filosóficas',
      body: `Primera enseñanza: Filosofía hindú — Bhagavad Gita.

En el capítulo 6, versos 16–17, la Bhagavad Gita presenta la importancia de la moderación y el equilibrio en aspectos cotidianos como la alimentación, el descanso, la actividad y la recreación.

El texto enseña que una vida equilibrada favorece la práctica del yoga y evita los extremos.

Esta reflexión nos invita a comprender que el equilibrio no consiste en reprimir nuestras necesidades ni en entregarnos sin medida a cada impulso, sino en cultivar una relación proporcionada con nuestra vida.`,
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
      body: `Las respuestas se guardan en tu diario personal (Programa 2, Día 14).

1. ¿Cuál ha sido el aprendizaje más importante para mí durante los días 8–13?
2. ¿Qué he descubierto sobre mi relación con las emociones y los deseos?
3. ¿Qué aspecto de mi vida he empezado a vivir de una manera diferente?
4. ¿Qué capacidad quiero seguir cultivando?

Las preguntas son comunes a los cuatro niveles. La profundidad de las respuestas dependerá del nivel elegido.`,
    },
    {
      kind: EditorialBlockKind.challenge,
      sortOrder: 9,
      title: 'Reto de integración — Llevar un aprendizaje de la etapa a la práctica',
      body: `Escoge una sola acción inspirada en los aprendizajes de esta etapa y llévala a la práctica durante el día.

Puede ser hacer una pausa antes de reaccionar, disfrutar conscientemente de una actividad, dedicar un momento a crear, adaptarte a un pequeño cambio o cuidar una relación.

No intentes hacerlo todo. Elige aquello que tenga más sentido para tu momento actual.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 10,
      title: 'Integración y mensaje de cierre',
      body: `Durante estos siete días hemos aprendido que nuestro mundo emocional no es algo que debamos controlar constantemente.

Podemos escucharlo, comprenderlo y relacionarnos con él de una manera más consciente.

También hemos descubierto que vivir con equilibrio implica disfrutar, crear, adaptarnos y compartir sin olvidarnos de nuestras propias necesidades.

No se trata de alcanzar un estado emocional perfecto, sino de desarrollar una relación más libre y madura con nuestra experiencia.

Con este día cerramos la segunda etapa de Svadhisthana. En la siguiente comenzaremos a integrar estos aprendizajes de una manera más estable en nuestra vida cotidiana.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 11,
      title: 'Referencias y fuentes',
      body: `- Bhagavad Gita: capítulo 6, versos 16–17. Enseñanza sobre moderación y equilibrio en la vida y la práctica del yoga.
- Carol D. Ryff: “Happiness Is Everything, or Is It? Explorations on the Meaning of Psychological Well-Being” (1989), Journal of Personality and Social Psychology, 57(6), 1069–1081. DOI: 10.1037/0022-3514.57.6.1069.

Nota: Las enseñanzas se presentan con finalidad educativa y de autoconocimiento. El modelo de Ryff se utiliza como marco general de bienestar psicológico, no como una evaluación ni un diagnóstico.`,
    },
  ];
}

export function buildSvadhisthanaDay14ModalitiesCreate(): ModalityCreate[] {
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

Objetivo: Reconocer lo aprendido durante los días 8–13 y elegir una práctica concreta que ayude a mantener una relación más consciente con nuestras emociones, deseos, disfrute, creatividad, cambios y relaciones.

Recuerda algo importante que hayas aprendido durante los últimos días.

Puede ser reconocer una emoción, disfrutar de un momento sencillo, expresar algo que necesitabas o adaptarte a un cambio.

Pregúntate:

- ¿Qué he descubierto sobre mí?
- ¿Qué pequeña cosa puedo llevar a mi vida cotidiana?

Escoge una acción sencilla para practicar hoy.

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

Objetivo: Reconocer lo aprendido durante los días 8–13 y elegir una práctica concreta que ayude a mantener una relación más consciente con nuestras emociones, deseos, disfrute, creatividad, cambios y relaciones.

Comprensión · 3 minutos

Lee la enseñanza central y recuerda los aprendizajes principales de los días 8–13.

Ejercicio de integración · 5 minutos

Escoge uno de estos ámbitos:

- Reconocer tus patrones emocionales.
- Comprender tus deseos.
- Disfrutar de una experiencia sencilla.
- Dar espacio a tu creatividad.
- Adaptarte a un cambio.
- Cuidar una relación.

Pregúntate qué has aprendido y elige una pequeña acción para aplicarlo hoy.

Meditación · 2 minutos

Cierra los ojos y observa la respiración. Recuerda que no necesitas cambiarlo todo. Puedes avanzar mediante pequeños gestos de conciencia y cuidado.`,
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

Objetivo: Reconocer lo aprendido durante los días 8–13 y elegir una práctica concreta que ayude a mantener una relación más consciente con nuestras emociones, deseos, disfrute, creatividad, cambios y relaciones.

Enseñanza · 5 minutos

Profundiza en la relación entre los distintos aprendizajes de esta etapa y reflexiona sobre cómo pueden expresarse en tu vida cotidiana.

Investigación e integración · 8 minutos

Revisa los días 8–13 y responde:

- ¿Qué he comprendido sobre mis patrones emocionales?
- ¿Qué he descubierto sobre mis deseos y motivaciones?
- ¿Qué lugar ocupa el disfrute en mi vida?
- ¿Me permito explorar y crear?
- ¿Cómo reacciono ante los cambios?
- ¿Cómo cuido mis relaciones y mis límites?

Después, escoge un único aspecto que quieras seguir cultivando.

Meditación · 5 minutos

Permanece en silencio y observa tu experiencia presente. Reconoce pensamientos, emociones y sensaciones sin intentar modificarlos. Permite que todo forme parte de la experiencia.

Integración escrita · 2 minutos

Escribe una acción concreta y realista que quieras mantener en tu vida cotidiana.`,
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

Objetivo: Reconocer lo aprendido durante los días 8–13 y elegir una práctica concreta que ayude a mantener una relación más consciente con nuestras emociones, deseos, disfrute, creatividad, cambios y relaciones.

Estudio y contemplación filosófica · 5 minutos

Estudia los versos 16–17 del capítulo 6 de la Bhagavad Gita y el modelo de bienestar psicológico de Carol Ryff.

Contempla esta pregunta: ¿Cómo puedo cultivar una vida equilibrada sin convertir el equilibrio en una nueva forma de exigencia?

Autoindagación e integración escrita · 5–10 minutos

Revisa los aprendizajes de los días 8–13 y contempla:

- ¿Qué he comprendido sobre mi mundo emocional?
- ¿Qué patrones he empezado a reconocer?
- ¿Qué deseos quiero orientar de manera más consciente?
- ¿He recuperado algún espacio para el disfrute o la creatividad?
- ¿Qué he aprendido sobre mi capacidad de adaptación?
- ¿Cómo puedo cuidar mis relaciones sin perder mi autonomía?
- ¿Qué aspecto de mi vida necesita ahora más atención y equilibrio?

No intentes responder a todo con profundidad. Escoge los descubrimientos más significativos y escribe una intención concreta para llevarlos a la práctica.`,
        },
        {
          kind: EditorialBlockKind.meditation,
          sortOrder: 1,
          title: 'Meditación guiada — 15 minutos',
          body: `Permanece en silencio, observando la experiencia tal como aparece. Reconoce las emociones, los pensamientos y las sensaciones sin intentar controlarlos. Contempla la posibilidad de vivir con apertura, equilibrio y libertad, permitiendo que cada experiencia encuentre su lugar.

Audio (15 min) — pendiente de entrega editorial.`,
        },
      ],
    },
  };
}
