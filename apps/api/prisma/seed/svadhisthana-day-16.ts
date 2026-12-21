/**
 * Svadhisthana (programa 2) — día 16 editorial seed.
 * Ficha técnica cliente · etapa Integrar · DOC-03.2.
 */
import {
  EditorialBlockKind,
  EditorialModalitySlug,
  Prisma,
} from '@prisma/client';

export const SVADHISTHANA_DAY_16_TITLE =
  'Cultivar la alegría compartida: aprender a celebrar el bienestar propio y ajeno';

export const SVADHISTHANA_DAY_16_ORDINAL = 16;

type ModalityCreate = Prisma.EditorialDayModalityCreateWithoutDayInput;
type BlockCreate = Prisma.EditorialContentBlockCreateWithoutModalityInput;

const AFFIRMATION_YO_SOY = `YO SOY APERTURA PARA DISFRUTAR Y COMPARTIR LA ALEGRÍA DE VIVIR.`;

function sharedBlocks(): BlockCreate[] {
  return [
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 0,
      title: 'Programa 2 · Svadhisthana',
      body: `Chakra sacro (segundo chakra), tradicionalmente asociado al elemento agua.

Día 16 de 21 · Etapa Integrar (días 15–21).`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 1,
      title: 'Etapa · Integrar',
      body: `Etapa 3 — Integrar (días 15–21).

Después de trabajar la capacidad de sentir y elegir conscientemente, hoy vamos a prestar atención a una dimensión fundamental de nuestra vida emocional: la alegría.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 2,
      title: 'Tema central',
      body: 'Cultivar la alegría, reconocer las experiencias que nos nutren y aprender a alegrarnos también por el bienestar de los demás.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 3,
      title: 'Objetivo del día',
      body: `Desarrollar una relación más consciente con las emociones agradables, aprendiendo a reconocerlas, disfrutarlas y compartirlas sin comparaciones, envidias ni necesidad de apropiarnos de ellas.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 4,
      title: 'Idea central',
      body: `La alegría no tiene por qué ser un acontecimiento extraordinario. También puede aparecer en los pequeños momentos cotidianos.

Aprender a reconocer y compartir el bienestar nos ayuda a vivir con mayor apertura y a relacionarnos con los demás desde una actitud menos competitiva.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 5,
      title: 'Enseñanza central',
      body: `En ocasiones prestamos mucha atención a aquello que nos preocupa, nos falta o nos produce malestar, y pasamos por alto los momentos agradables que también forman parte de nuestra vida.

Una conversación, una comida compartida, una actividad creativa, un paseo por la naturaleza o el éxito de alguien a quien queremos pueden despertar alegría.

Sin embargo, a veces nos cuesta disfrutar plenamente. Nos comparamos, pensamos que los demás tienen más suerte o sentimos que el bienestar ajeno pone de manifiesto nuestras propias carencias.

Hoy vamos a explorar otra posibilidad: aprender a celebrar.

Celebrar no significa negar las dificultades ni obligarnos a estar felices. Tampoco significa que debamos sentir alegría constantemente.

Significa permitirnos reconocer los momentos que nos hacen bien y abrirnos a la posibilidad de alegrarnos sinceramente por los demás.

Cuando una persona cercana consigue algo importante, podemos acompañar su alegría sin convertir su éxito en una comparación con nuestra propia vida.

La alegría no tiene por qué ser una experiencia aislada o competitiva. También puede ser una forma de conexión.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 6,
      title: 'Enseñanzas filosóficas',
      body: `Primera enseñanza — Budismo: Muditā, la alegría apreciativa

Fuente: Tevijja Sutta, Dīgha Nikāya 13.

En el budismo se presenta muditā, habitualmente traducida como alegría apreciativa o alegría empática: la disposición a alegrarse por el bienestar y la felicidad de otros.

Esta actitud forma parte de las cuatro cualidades contemplativas conocidas como brahmavihāras, junto con la benevolencia, la compasión y la ecuanimidad.

Aplicación al día:

Podemos entrenar la capacidad de alegrarnos cuando alguien a quien queremos vive una experiencia positiva, sin compararnos ni sentir que su felicidad disminuye la nuestra.

También podemos aprender a reconocer con gratitud los pequeños momentos agradables de nuestra propia vida.

Precisión: muditā es una enseñanza contemplativa budista. Su presentación como ejercicio cotidiano es una adaptación pedagógica, no una afirmación de que podamos producir alegría a voluntad.

Segunda enseñanza — Psicología: la función de las emociones positivas

Autora y fuente: Barbara L. Fredrickson (2001), “The Role of Positive Emotions in Positive Psychology: The Broaden-and-Build Theory of Positive Emotions”, American Psychologist, 56(3), 218–226.

La teoría de ampliación y construcción propone que algunas emociones positivas, como la alegría, el interés o el amor, pueden ampliar temporalmente nuestro repertorio de pensamiento y acción y contribuir a desarrollar recursos personales y sociales.

Esto ayuda a comprender por qué no debemos prestar atención únicamente al malestar: las experiencias agradables también tienen un papel importante en nuestra vida.

Aplicación al día:

Podemos dar espacio a actividades que despierten interés, conexión, disfrute y alegría, sin convertirlas en obligaciones ni perseguir un estado emocional permanente.

Precisión: la teoría describe tendencias generales estudiadas en psicología; no significa que las emociones positivas resuelvan todos los problemas ni que debamos sentirnos bien constantemente.`,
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
      body: `Las respuestas se guardan en tu diario personal (Programa 2, Día 16).

1. ¿Qué pequeños momentos despiertan alegría en mi vida?
2. ¿Me permito disfrutar sin sentir que debo hacer algo más?
3. ¿Cómo me siento cuando alguien cercano consigue algo que desea?
4. ¿Qué cambia en mí cuando dejo de compararme y simplemente celebro?

Las preguntas son comunes a los cuatro niveles. La profundidad de las respuestas dependerá del nivel elegido.`,
    },
    {
      kind: EditorialBlockKind.challenge,
      sortOrder: 9,
      title: 'Reto de integración — Disfrutar y celebrar el bienestar',
      body: `Hoy realiza dos acciones:

1. Dedica un momento a disfrutar conscientemente de algo sencillo que te haga bien.

2. Comparte sinceramente la alegría de otra persona: felicítala, acompáñala o hazle saber que te alegra su bienestar.

No lo hagas por obligación. Busca que sea un gesto auténtico.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 10,
      title: 'Integración y mensaje de cierre',
      body: `No todas las emociones nos piden resolver algo. Algunas simplemente nos invitan a disfrutar, compartir y estar presentes.

La alegría también necesita espacio en nuestro camino de autoconocimiento.

Podemos aprender a disfrutar de nuestra propia vida sin compararla constantemente con la de los demás, y a celebrar el bienestar ajeno sin sentir que perdemos algo.

La alegría que se comparte no necesita competir. Puede convertirse en un puente de conexión.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 11,
      title: 'Referencias y fuentes',
      body: `- Dīgha Nikāya 13, Tevijja Sutta. Enseñanza de las cuatro moradas inconmensurables, incluida muditā.
- 
- Fredrickson, B. L. (2001). “The Role of Positive Emotions in Positive Psychology: The Broaden-and-Build Theory of Positive Emotions”. American Psychologist, 56(3), 218–226.`,
    },
  ];
}

export function buildSvadhisthanaDay16ModalitiesCreate(): ModalityCreate[] {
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

Objetivo: Desarrollar una relación más consciente con las emociones agradables, aprendiendo a reconocerlas, disfrutarlas y compartirlas sin comparaciones, envidias ni necesidad de apropiarnos de ellas.

1. Dedica un minuto a recordar tres pequeños momentos agradables de los últimos días.

2. Durante dos minutos, elige uno y recuerda qué lo hizo especial.

3. Dedica dos minutos a pensar en una persona que haya vivido recientemente algo bueno y considera cómo podrías compartir sinceramente su alegría.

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

Objetivo: Desarrollar una relación más consciente con las emociones agradables, aprendiendo a reconocerlas, disfrutarlas y compartirlas sin comparaciones, envidias ni necesidad de apropiarnos de ellas.

3 minutos — Enseñanza y reflexión: comprende qué significa la alegría apreciativa y por qué las emociones positivas también merecen atención.
5 minutos — Ejercicio: recuerda una experiencia agradable propia y una experiencia positiva de otra persona. Escribe qué sentiste en cada caso y si apareció alguna comparación. Después, expresa mentalmente una felicitación sincera a esa persona.
2 minutos — Meditación guiada: recuerda a alguien cuyo bienestar te alegre y cultiva una actitud de buenos deseos, sin forzar ninguna emoción.`,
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

Objetivo: Desarrollar una relación más consciente con las emociones agradables, aprendiendo a reconocerlas, disfrutarlas y compartirlas sin comparaciones, envidias ni necesidad de apropiarnos de ellas.

5 minutos — Estudio: profundiza en muditā y en la teoría de ampliación y construcción de las emociones positivas.
8 minutos — Reflexión escrita:
  - ¿Qué pequeños momentos me producen alegría?
  - ¿Me permito disfrutarlos sin anticipar que terminarán?
  - ¿Cómo reacciono ante los logros y la felicidad de otras personas?
  - ¿En qué ocasiones me comparo y pierdo la capacidad de celebrar?
  - ¿Qué puedo hacer para compartir más alegría de manera genuina?
5 minutos — Meditación: contempla a una persona que esté viviendo algo positivo. Observa si surge alegría, indiferencia o comparación. No te juzgues; cultiva suavemente el deseo de que su bienestar continúe.
2 minutos — Integración escrita: identifica una acción concreta para alimentar la alegría compartida.`,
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

Objetivo: Desarrollar una relación más consciente con las emociones agradables, aprendiendo a reconocerlas, disfrutarlas y compartirlas sin comparaciones, envidias ni necesidad de apropiarnos de ellas.

5 minutos — Estudio contemplativo: profundiza en muditā y en la función de las emociones positivas. Reflexiona sobre la diferencia entre disfrutar del bienestar y depender de él.
5–10 minutos — Autoindagación: escribe sobre tu relación con la alegría. Explora qué te permite disfrutar, qué te hace compararte y cómo reaccionas ante el bienestar de los demás. Reconoce también si te cuesta permitirte estar bien.
15 minutos — Meditación contemplativa: comienza observando una experiencia agradable de tu vida. Permite que aparezca el recuerdo sin aferrarte a él. Después, dirige una actitud de buenos deseos hacia alguien que aprecias y, si te resulta natural, hacia personas con las que no tienes una relación cercana. No fuerces sentimientos; la intención consciente también forma parte de la práctica.`,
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
