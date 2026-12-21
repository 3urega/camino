/**
 * Svadhisthana (programa 2) — día 15 editorial seed.
 * Ficha técnica cliente · etapa Integrar · DOC-03.2.
 */
import {
  EditorialBlockKind,
  EditorialModalitySlug,
  Prisma,
} from '@prisma/client';

export const SVADHISTHANA_DAY_15_TITLE =
  'Vivir en coherencia con nuestro mundo emocional: sentir, elegir y actuar conscientemente';

export const SVADHISTHANA_DAY_15_ORDINAL = 15;

type ModalityCreate = Prisma.EditorialDayModalityCreateWithoutDayInput;
type BlockCreate = Prisma.EditorialContentBlockCreateWithoutModalityInput;

const AFFIRMATION_YO_SOY = `YO SOY CONCIENCIA, EQUILIBRIO Y LIBERTAD PARA SENTIR Y ELEGIR.`;

function sharedBlocks(): BlockCreate[] {
  return [
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 0,
      title: 'Programa 2 · Svadhisthana',
      body: `Chakra sacro (segundo chakra), tradicionalmente asociado al elemento agua.

Día 15 de 21 · Etapa Integrar (días 15–21).`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 1,
      title: 'Etapa · Integrar',
      body: `Etapa 3 — Integrar (días 15–21).

Comenzamos la última etapa del programa. Después de reconocer nuestro mundo emocional y comprender algunos de sus mecanismos, ahora vamos a llevar ese aprendizaje a nuestra vida cotidiana.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 2,
      title: 'Tema central',
      body: 'Aprender a escuchar nuestras emociones, tanto agradables como desagradables, y decidir conscientemente cómo actuar.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 3,
      title: 'Objetivo del día',
      body: `Comprender que todas las emociones merecen ser escuchadas, pero que ninguna tiene por qué convertirse automáticamente en una orden. Aprender a tenerlas en cuenta y elegir nuestras acciones de acuerdo con nuestros valores y circunstancias.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 4,
      title: 'Idea central',
      body: `Sentir es parte de nuestra naturaleza. No siempre podemos elegir lo que sentimos, pero podemos aprender a relacionarnos con ello y decidir cómo queremos responder.

La conciencia emocional no consiste en controlar o eliminar las emociones, sino en escucharlas sin quedar completamente dirigidos por ellas.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 5,
      title: 'Enseñanza central',
      body: `A lo largo de estos días hemos aprendido a reconocer emociones, comprender deseos, disfrutar de las experiencias, expresar nuestra sensibilidad y relacionarnos con los demás.

Ahora damos un paso más: ¿cómo llevamos todo esto a nuestras decisiones?

Imaginemos que sentimos enfado. Podemos escucharlo y descubrir que algo nos ha molestado, pero no tenemos por qué responder con agresividad.

Si sentimos miedo, podemos reconocerlo sin permitir que decida siempre por nosotros.

Y si sentimos alegría, entusiasmo o ilusión, podemos disfrutar de esas emociones sin aferrarnos a ellas ni exigir que permanezcan para siempre.

Las emociones no son enemigas de la razón, ni la razón tiene que luchar contra ellas. Ambas pueden ofrecernos información valiosa.

La práctica consiste en crear un pequeño espacio entre lo que sentimos y lo que hacemos. En ese espacio podemos preguntarnos:

¿Qué estoy sintiendo?

¿Qué información puede aportarme esta emoción?

¿Qué respuesta sería coherente con la persona que quiero ser y con las circunstancias que estoy viviendo?

No se trata de ignorar lo que sentimos para cumplir una norma externa. Se trata de integrar nuestras emociones, nuestros valores y nuestra capacidad de elegir.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 6,
      title: 'Enseñanzas filosóficas',
      body: `Primera enseñanza — Vedanta y filosofía hindú: la metáfora del carro

Fuente: Katha Upanishad, I.3.3–9.

En este pasaje aparece una metáfora tradicional: el ser humano es comparado con un carro. El cuerpo representa el carro, los sentidos son los caballos, la mente son las riendas y el discernimiento es el conductor. El texto también presenta al ātman como el señor del carro.

La imagen invita a reflexionar sobre la importancia de no vivir arrastrados por cada impulso, sino de desarrollar discernimiento y dirección interior.

Aplicación al día:

Podemos escuchar nuestras sensaciones y emociones sin dejar que cada impulso determine nuestra conducta. La metáfora nos recuerda la importancia de cultivar una dirección consciente.

Precisión: el texto no presenta una teoría psicológica moderna de las emociones. La aplicación a la vida emocional es una adaptación pedagógica de su metáfora.

Segunda enseñanza — Psicología: aceptación y acción guiada por valores

Autores y fuente: Steven C. Hayes, Kirk D. Strosahl y Kelly G. Wilson (1999), Acceptance and Commitment Therapy: An Experiential Approach to Behavior Change.

La Terapia de Aceptación y Compromiso propone desarrollar flexibilidad psicológica: poder entrar en contacto con pensamientos y emociones, incluso cuando son incómodos, y actuar de acuerdo con valores elegidos.

No significa resignarse, tolerarlo todo ni actuar sin tener en cuenta las emociones. Significa que no necesitamos esperar a sentirnos de una manera determinada para dar un paso que consideramos importante.

Aplicación al día:

Podemos sentir inseguridad y aun así expresar algo importante con respeto. Podemos sentir enfado y elegir una respuesta cuidadosa. También podemos sentir alegría y permitirnos disfrutarla.

Precisión: esta enseñanza es una adaptación divulgativa de conceptos de la ACT. No sustituye un tratamiento psicológico ni pretende resolver por sí sola dificultades emocionales complejas.`,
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
      body: `Las respuestas se guardan en tu diario personal (Programa 2, Día 15).

1. ¿Qué emoción he aprendido a escuchar mejor?
2. ¿En qué situaciones confundo lo que siento con lo que debo hacer?
3. ¿Qué valores quiero tener presentes cuando tomo decisiones?
4. ¿Cómo puedo integrar mis emociones sin dejarme dominar por los impulsos?

Las preguntas son comunes a los cuatro niveles. La profundidad de las respuestas dependerá del nivel elegido.`,
    },
    {
      kind: EditorialBlockKind.challenge,
      sortOrder: 9,
      title: 'Reto de integración — Pausa consciente ante una emoción',
      body: `Durante el día, cuando aparezca una emoción significativa, haz una pequeña pausa antes de actuar.

Reconoce lo que sientes, escucha qué puede estar indicándote y elige conscientemente cómo responder.

Hazlo también con las emociones agradables: permítete disfrutarlas sin necesidad de retenerlas.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 10,
      title: 'Integración y mensaje de cierre',
      body: `No necesitamos dejar de sentir para vivir conscientemente.

La alegría, el miedo, la tristeza, la ilusión, el enfado y la calma forman parte de nuestra experiencia humana.

El camino no consiste en convertirnos en personas que nunca reaccionan, sino en desarrollar la capacidad de reconocer lo que ocurre dentro de nosotros y elegir, cada vez con mayor libertad, cómo queremos vivirlo.

Sentir forma parte de la vida. Elegir cómo responder forma parte de nuestra conciencia.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 11,
      title: 'Referencias y fuentes',
      body: `- Katha Upanishad, I.3.3–9. Metáfora del carro, los sentidos, la mente, el discernimiento y el ātman.
- 
- Hayes, S. C., Strosahl, K. D. y Wilson, K. G. (1999). Acceptance and Commitment Therapy: An Experiential Approach to Behavior Change. Guilford Press.`,
    },
  ];
}

export function buildSvadhisthanaDay15ModalitiesCreate(): ModalityCreate[] {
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

Objetivo: Comprender que todas las emociones merecen ser escuchadas, pero que ninguna tiene por qué convertirse automáticamente en una orden. Aprender a tenerlas en cuenta y elegir nuestras acciones de acuerdo con nuestros valores y circunstancias.

1. Dedica un minuto a recordar una situación reciente, agradable o desagradable, en la que hayas sentido una emoción significativa.

2. Durante dos minutos, identifica qué sentiste y cómo respondiste.

3. Dedica dos minutos a imaginar otra respuesta posible, más coherente con tus valores y con la situación.

No busques juzgarte. Solo observa que entre sentir y actuar puede existir un espacio de elección.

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

Objetivo: Comprender que todas las emociones merecen ser escuchadas, pero que ninguna tiene por qué convertirse automáticamente en una orden. Aprender a tenerlas en cuenta y elegir nuestras acciones de acuerdo con nuestros valores y circunstancias.

3 minutos — Enseñanza y reflexión: comprende la diferencia entre sentir una emoción y actuar automáticamente desde ella.
5 minutos — Ejercicio: recuerda una situación cotidiana y completa estas tres frases:
  - Sentí…
  - Mi primer impulso fue…
  - Una respuesta coherente con mis valores podría ser…
2 minutos — Meditación guiada: observa las emociones que aparecen, permite que estén presentes y recuerda que puedes escucharlas sin tener que actuar inmediatamente desde ellas.`,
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

Objetivo: Comprender que todas las emociones merecen ser escuchadas, pero que ninguna tiene por qué convertirse automáticamente en una orden. Aprender a tenerlas en cuenta y elegir nuestras acciones de acuerdo con nuestros valores y circunstancias.

5 minutos — Estudio: profundiza en la metáfora del carro y en la idea de flexibilidad psicológica.
8 minutos — Autoindagación escrita:
  - ¿En qué situaciones suelo actuar impulsivamente?
  - ¿Qué emociones agradables o desagradables me cuesta escuchar?
  - ¿Qué valores quiero que orienten mis decisiones?
  - ¿Qué pequeña elección podría realizar de manera más consciente?
5 minutos — Meditación: observa las sensaciones y emociones sin rechazarlas ni perseguirlas. Cuando aparezca un impulso, reconócelo y deja espacio antes de responder.
2 minutos — Integración escrita: formula una decisión concreta que quieras poner en práctica.`,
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

Objetivo: Comprender que todas las emociones merecen ser escuchadas, pero que ninguna tiene por qué convertirse automáticamente en una orden. Aprender a tenerlas en cuenta y elegir nuestras acciones de acuerdo con nuestros valores y circunstancias.

5 minutos — Estudio contemplativo: profundiza en la metáfora del carro y en la flexibilidad psicológica. Reflexiona sobre la diferencia entre reaccionar y responder.
5–10 minutos — Autoindagación: escribe sobre una situación significativa en la que una emoción haya condicionado tu comportamiento. Explora qué sentías, qué necesitabas, qué valor era importante para ti y qué respuesta elegirías ahora. No es necesario buscar recuerdos dolorosos ni forzar una experiencia intensa.
15 minutos — Meditación contemplativa: permanece atento a las sensaciones, pensamientos y emociones que surjan. No intentes modificarlos. Reconócelos y vuelve suavemente a la presencia. Contempla la posibilidad de sentir plenamente sin perder tu capacidad de elegir.`,
        },
        {
          kind: EditorialBlockKind.meditation,
          sortOrder: 1,
          title: 'Meditación guiada — 15 minutos',
          body: `Audio de meditación (15 min) — pendiente de entrega editorial.`,
        },
      ],
    },
  };
}
