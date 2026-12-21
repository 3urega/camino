/**
 * Svadhisthana (programa 2) — día 13 editorial seed.
 * Ficha técnica cliente · etapa Comprender y transformar · DOC-03.2.
 */
import {
  EditorialBlockKind,
  EditorialModalitySlug,
  Prisma,
} from '@prisma/client';

export const SVADHISTHANA_DAY_13_TITLE =
  'Relacionarnos sin perdernos: cultivar vínculos con cuidado y límites';

export const SVADHISTHANA_DAY_13_ORDINAL = 13;

type ModalityCreate = Prisma.EditorialDayModalityCreateWithoutDayInput;
type BlockCreate = Prisma.EditorialContentBlockCreateWithoutModalityInput;

const AFFIRMATION_YO_SOY = `YO SOY AMOR, RESPETO Y EQUILIBRIO EN MIS RELACIONES.

Aprendo a cuidar y a dejarme cuidar. Puedo expresar lo que siento y reconocer mis necesidades sin dejar de respetar a los demás. Comprendo que amar no significa olvidarme de mí mismo ni controlar a otra persona. Cultivo relaciones basadas en la escucha, la libertad, el respeto y el cuidado mutuo.`;

function sharedBlocks(): BlockCreate[] {
  return [
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 0,
      title: 'Programa 2 · Svadhisthana',
      body: `Chakra sacro (segundo chakra), tradicionalmente asociado al elemento agua.

Día 13 de 21 · Etapa Comprender y transformar (días 8–14).`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 1,
      title: 'Etapa · Comprender y transformar',
      body: `En la etapa Comprender y transformar (días 8–14) hoy reflexionamos sobre las relaciones: cuidar los vínculos sin olvidar nuestras necesidades, valores y límites.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 2,
      title: 'Tema central',
      body: 'Las relaciones afectivas: aprender a cuidar nuestros vínculos sin abandonar nuestras propias necesidades, valores y límites.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 3,
      title: 'Objetivo del día',
      body: 'Reconocer cómo nos relacionamos con las personas importantes de nuestra vida y comprender la importancia del cuidado mutuo, la comunicación y los límites personales.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 4,
      title: 'Idea central',
      body: 'Una relación sana necesita cercanía y cuidado, pero también respeto por la individualidad y las necesidades de cada persona.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 5,
      title: 'Enseñanza central',
      body: `Las relaciones forman parte esencial de nuestra vida. A través de ellas compartimos experiencias, afecto, confianza, apoyo y crecimiento.

Sin embargo, relacionarnos no siempre resulta sencillo.

A veces damos más de lo que podemos sostener, evitamos expresar lo que necesitamos o aceptamos situaciones por miedo al rechazo. En otras ocasiones, podemos centrarnos tanto en nuestras propias necesidades que dejamos de escuchar a la otra persona.

Una relación equilibrada requiere aprender a cuidar y a dejarnos cuidar.

Para ello podemos desarrollar tres capacidades:

- Escucha: prestar atención a lo que la otra persona expresa, sin preparar inmediatamente una respuesta.
- Expresión: comunicar nuestras necesidades, emociones y desacuerdos con respeto.
- Límites: reconocer qué podemos ofrecer, qué necesitamos y qué situaciones no estamos dispuestos a aceptar.

Poner límites no significa rechazar a alguien ni dejar de quererlo. Significa reconocer que también somos responsables de nuestro bienestar y que cada persona tiene su propia individualidad.

Del mismo modo, cuidar a alguien no significa responsabilizarnos de todas sus emociones, decisiones o problemas.

Una relación sana no exige que renunciemos a nosotros mismos. Permite que dos personas puedan encontrarse, compartir y crecer sin perder su propia identidad.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 6,
      title: 'Enseñanzas filosóficas',
      body: `Primera enseñanza: Cristianismo contemplativo — Evangelio según Juan.

En Juan 13:34–35, Jesús presenta el amor mutuo como una señal distintiva de sus discípulos.

Este pasaje nos invita a reflexionar sobre el amor expresado mediante el cuidado y la relación con los demás.

El texto fundamenta una reflexión sobre el amor y el cuidado mutuo, pero no desarrolla una teoría moderna de los límites personales ni de la asertividad.`,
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
      body: `Las respuestas se guardan en tu diario personal (Programa 2, Día 13).

1. ¿Qué he descubierto hoy sobre mi manera de relacionarme?
2. ¿Me resulta fácil expresar mis necesidades y emociones?
3. ¿En qué situaciones me cuesta reconocer o comunicar mis límites?
4. ¿Cómo puedo cuidar a los demás sin olvidarme de mí?

Las preguntas son comunes a los cuatro niveles. La profundidad de las respuestas dependerá del nivel elegido.`,
    },
    {
      kind: EditorialBlockKind.challenge,
      sortOrder: 9,
      title: 'Reto de integración — Una acción consciente en una relación',
      body: `Realiza hoy una pequeña acción que favorezca una relación más consciente.

Puede ser escuchar a alguien con atención, expresar agradecimiento, comunicar una necesidad sencilla o dedicar tiempo de calidad a una persona importante.

Hazlo desde la libertad, no desde la obligación de agradar.

Si necesitas expresar un límite, elige un contexto seguro y una forma respetuosa de comunicarlo. No tienes que afrontar ninguna conversación que pueda ponerte en peligro.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 10,
      title: 'Integración y mensaje de cierre',
      body: `Relacionarnos de manera consciente significa aprender a compartir sin perdernos, cuidar sin controlar y expresar nuestras necesidades sin dejar de escuchar a los demás.

El amor no exige que renunciemos a nuestra individualidad.

Podemos construir vínculos más sanos cuando el respeto, la libertad y el cuidado mutuo forman parte de nuestras relaciones.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 11,
      title: 'Referencias y fuentes',
      body: `- Biblia: Evangelio según Juan 13:34–35. Enseñanza sobre el amor mutuo.
- Robert E. Alberti y Michael L. Emmons: Your Perfect Right. Obra de referencia sobre asertividad y comunicación interpersonal.

Nota: Las enseñanzas se presentan con finalidad educativa y de autoconocimiento. No constituyen terapia de pareja ni intervención psicológica. En situaciones de violencia o riesgo, la seguridad personal tiene prioridad.`,
    },
  ];
}

export function buildSvadhisthanaDay13ModalitiesCreate(): ModalityCreate[] {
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

Objetivo: Reconocer cómo nos relacionamos con las personas importantes de nuestra vida y comprender la importancia del cuidado mutuo, la comunicación y los límites personales.

Piensa en una persona importante de tu vida.

Pregúntate:

- ¿Cómo le demuestro que me importa?
- ¿Me permito expresar lo que necesito?
- ¿Escucho también lo que necesita la otra persona?

Escoge una pequeña acción de cuidado que puedas realizar hoy, sin olvidarte de tus propias necesidades.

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

Objetivo: Reconocer cómo nos relacionamos con las personas importantes de nuestra vida y comprender la importancia del cuidado mutuo, la comunicación y los límites personales.

Comprensión · 3 minutos

Lee la enseñanza central y reflexiona sobre la diferencia entre cuidar a alguien y olvidarte de ti mismo.

Ejercicio · 5 minutos

Piensa en una relación cotidiana y observa:

- ¿Qué aporto a esta relación?
- ¿Qué recibo?
- ¿Qué me cuesta expresar?
- ¿Hay alguna necesidad o límite que debería comunicar con mayor claridad?

No necesitas resolver ningún conflicto ahora. Simplemente reconoce qué aspecto podrías cuidar mejor.

Meditación · 2 minutos

Cierra los ojos y lleva la atención a la respiración. Recuerda que puedes ofrecer cuidado a los demás sin dejar de respetarte. Permite que esta idea esté presente sin exigirte ninguna decisión inmediata.`,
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

Objetivo: Reconocer cómo nos relacionamos con las personas importantes de nuestra vida y comprender la importancia del cuidado mutuo, la comunicación y los límites personales.

Enseñanza · 5 minutos

Profundiza en la relación entre cuidado mutuo, escucha, comunicación y límites personales.

Investigación personal · 8 minutos

Escoge una relación significativa y reflexiona:

- ¿Puedo expresar lo que siento con sinceridad?
- ¿Escucho sin intentar controlar la respuesta de la otra persona?
- ¿Doy más de lo que realmente puedo ofrecer?
- ¿Me cuesta decir que no?
- ¿Respeto los límites de la otra persona?
- ¿Qué conversación o pequeño cambio podría mejorar esta relación?

No necesitas abordar directamente un conflicto ni comunicar un límite hoy. Puedes empezar por comprenderlo y preparar una respuesta respetuosa.

Meditación · 5 minutos

Permanece en silencio y observa qué emociones aparecen al pensar en tus relaciones. Reconoce el afecto, la preocupación, la inseguridad o la incomodidad sin juzgarte.

Integración escrita · 2 minutos

Escribe una acción concreta para cuidar mejor una relación, respetando a ambas personas.`,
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

Objetivo: Reconocer cómo nos relacionamos con las personas importantes de nuestra vida y comprender la importancia del cuidado mutuo, la comunicación y los límites personales.

Estudio y contemplación filosófica · 5 minutos

Estudia Juan 13:34–35 y las aportaciones de Alberti y Emmons sobre la asertividad.

Contempla esta pregunta: ¿Cómo puedo amar y cuidar a otra persona sin renunciar a mi dignidad, mi libertad y mi responsabilidad personal?

Autoindagación e integración escrita · 5–10 minutos

Investiga tu manera de relacionarte:

- ¿Cómo expreso el afecto y el cuidado?
- ¿Qué me cuesta pedir o comunicar?
- ¿Confundo a veces amar con complacer?
- ¿Puedo respetar una diferencia sin intentar imponer mi punto de vista?
- ¿Reconozco mis límites y los de las demás personas?
- ¿Qué puedo hacer para construir relaciones más equilibradas?

Registra tus conclusiones y una acción de cuidado o comunicación que puedas realizar de manera realista y respetuosa.

No fuerces conversaciones, revelaciones personales ni confrontaciones. Si existe violencia, intimidación o riesgo, prioriza la seguridad y busca apoyo adecuado antes de intentar establecer límites directamente.`,
        },
        {
          kind: EditorialBlockKind.meditation,
          sortOrder: 1,
          title: 'Meditación guiada — 15 minutos',
          body: `Permanece en silencio. Observa los sentimientos que surgen al pensar en las personas importantes de tu vida. Permite que aparezcan el afecto, la distancia, la gratitud o la dificultad. Contempla la posibilidad de relacionarte desde el cuidado y el respeto, sin intentar controlar lo que sienten o hacen los demás.

Audio (15 min) — pendiente de entrega editorial.`,
        },
      ],
    },
  };
}
