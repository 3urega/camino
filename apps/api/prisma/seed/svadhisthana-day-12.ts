/**
 * Svadhisthana (programa 2) — día 12 editorial seed.
 * Ficha técnica cliente · etapa Comprender y transformar · DOC-03.2.
 */
import {
  EditorialBlockKind,
  EditorialModalitySlug,
  Prisma,
} from '@prisma/client';

export const SVADHISTHANA_DAY_12_TITLE =
  'Aprender a fluir con los cambios: desarrollar flexibilidad interior';

export const SVADHISTHANA_DAY_12_ORDINAL = 12;

type ModalityCreate = Prisma.EditorialDayModalityCreateWithoutDayInput;
type BlockCreate = Prisma.EditorialContentBlockCreateWithoutModalityInput;

const AFFIRMATION_YO_SOY = `YO SOY FLEXIBILIDAD Y EQUILIBRIO INTERIOR.

Acepto que la vida está en constante movimiento. Aprendo a adaptarme a los cambios sin perder de vista mis valores. No necesito que todo suceda como había imaginado. Puedo reconocer lo que siento, abrirme a nuevas posibilidades y encontrar formas conscientes de continuar mi camino.`;

function sharedBlocks(): BlockCreate[] {
  return [
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 0,
      title: 'Programa 2 · Svadhisthana',
      body: `Chakra sacro (segundo chakra), tradicionalmente asociado al elemento agua.

Día 12 de 21 · Etapa Comprender y transformar (días 8–14).`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 1,
      title: 'Etapa · Comprender y transformar',
      body: `La etapa Comprender y transformar (días 8–14) continúa con la flexibilidad interior: aprender a fluir con los cambios sin aferrarnos rígidamente a nuestras expectativas.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 2,
      title: 'Tema central',
      body: 'La flexibilidad ante los cambios: aprender a adaptarnos a las circunstancias sin aferrarnos rígidamente a nuestras expectativas.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 3,
      title: 'Objetivo del día',
      body: 'Reconocer cómo reaccionamos ante los cambios cotidianos y desarrollar la capacidad de ajustar nuestras respuestas sin perder de vista aquello que es importante para nosotros.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 4,
      title: 'Idea central',
      body: 'No siempre podemos elegir lo que sucede, pero podemos aprender a adaptarnos y encontrar nuevas maneras de continuar nuestro camino.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 5,
      title: 'Enseñanza central',
      body: `La vida está en constante movimiento. Cambian nuestras circunstancias, nuestras relaciones, nuestros proyectos y también nuestra manera de comprender las cosas.

Sin embargo, a veces esperamos que la realidad se comporte exactamente como habíamos imaginado.

Cuando algo cambia, podemos experimentar frustración, resistencia o inseguridad. Estas reacciones son humanas, pero si nos aferramos rígidamente a una única manera de hacer las cosas, podemos dificultar nuestra adaptación.

La flexibilidad interior consiste en reconocer lo que está ocurriendo, aceptar que las circunstancias han cambiado y explorar una respuesta adecuada a la nueva situación.

Ser flexible no significa renunciar a nuestros valores, tolerar cualquier situación ni aceptar pasivamente aquello que nos perjudica.

Significa distinguir entre lo que puede modificarse, lo que necesita tiempo y aquello que no depende de nosotros.

Por ejemplo, si un plan se cancela, podemos sentir decepción y, al mismo tiempo, buscar otra manera de aprovechar el día.

No necesitamos evitar la emoción que produce el cambio. Podemos reconocerla y después decidir cómo continuar.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 6,
      title: 'Enseñanzas filosóficas',
      body: `Primera enseñanza: Filosofía griega — Heráclito.

En el fragmento B12, Heráclito describe cómo las aguas de los ríos fluyen y cambian continuamente.

La imagen del río permite reflexionar sobre el movimiento y la transformación constantes de la realidad.

No debemos reducir su pensamiento a la idea simplista de que «todo cambia y nada permanece». El fragmento invita a contemplar la relación entre continuidad y transformación.`,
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
      body: `Las respuestas se guardan en tu diario personal (Programa 2, Día 12).

1. ¿Qué cambio he observado recientemente en mi vida?
2. ¿Cómo he reaccionado ante él?
3. ¿Qué expectativa me ha resultado difícil soltar?
4. ¿Qué puedo modificar y qué necesito aprender a reconocer como una circunstancia que no depende de mí?

Las preguntas son comunes a los cuatro niveles. La profundidad de las respuestas dependerá del nivel elegido.`,
    },
    {
      kind: EditorialBlockKind.challenge,
      sortOrder: 9,
      title: 'Reto de integración — Responder con flexibilidad ante un cambio',
      body: `Hoy, cuando aparezca un pequeño cambio en tus planes, evita reaccionar automáticamente.

Haz una pausa, reconoce lo que sientes y busca una alternativa posible.

No tienes que estar contento con el cambio ni aceptarlo todo. El reto consiste en descubrir que puedes responder de más de una manera.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 10,
      title: 'Integración y mensaje de cierre',
      body: `La flexibilidad no significa vivir sin dirección. Significa poder ajustar nuestro camino cuando las circunstancias cambian.

Podemos mantener nuestros valores y, al mismo tiempo, modificar nuestras expectativas, nuestros planes y nuestras respuestas.

Como el agua, podemos aprender a encontrar nuevos caminos sin dejar de avanzar.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 11,
      title: 'Referencias y fuentes',
      body: `- Heráclito: fragmento B12, conservado por fuentes antiguas. Reflexión sobre el movimiento y la continuidad en el cambio.
- Todd B. Kashdan y Jonathan Rottenberg: “Psychological Flexibility as a Fundamental Aspect of Health” (2010), Clinical Psychology Review, 30(7), 865–878. DOI: 10.1016/j.cpr.2010.03.001.

Nota: La flexibilidad psicológica se presenta como concepto educativo de autoconocimiento. Este ejercicio no constituye una intervención clínica ni implica aceptar situaciones perjudiciales.`,
    },
  ];
}

export function buildSvadhisthanaDay12ModalitiesCreate(): ModalityCreate[] {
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

Objetivo: Reconocer cómo reaccionamos ante los cambios cotidianos y desarrollar la capacidad de ajustar nuestras respuestas sin perder de vista aquello que es importante para nosotros.

Piensa en un pequeño cambio que haya ocurrido recientemente en tu día.

Puede ser un plan que se modifica, un retraso o una tarea que no sale como esperabas.

Pregúntate:

- ¿Qué había imaginado que ocurriría?
- ¿Qué ha sucedido realmente?
- ¿Qué otra posibilidad tengo ahora?

No necesitas resolver nada importante. Simplemente observa que puede haber más de una manera de continuar.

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

Objetivo: Reconocer cómo reaccionamos ante los cambios cotidianos y desarrollar la capacidad de ajustar nuestras respuestas sin perder de vista aquello que es importante para nosotros.

Comprensión · 3 minutos

Lee la enseñanza central y reflexiona sobre la diferencia entre adaptarse a una situación y renunciar a lo que consideramos importante.

Ejercicio · 5 minutos

Recuerda una situación cotidiana en la que un cambio haya alterado tus planes.

Escribe brevemente:

- Qué esperabas.
- Qué cambió.
- Cómo reaccionaste.
- Qué otra respuesta podrías explorar.

Meditación · 2 minutos

Cierra los ojos y observa la respiración. Imagina que, como el agua, puedes encontrar diferentes caminos cuando aparece un obstáculo. No necesitas forzar nada. Permite que la imagen te acompañe y vuelve tranquilamente al presente.`,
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

Objetivo: Reconocer cómo reaccionamos ante los cambios cotidianos y desarrollar la capacidad de ajustar nuestras respuestas sin perder de vista aquello que es importante para nosotros.

Enseñanza · 5 minutos

Profundiza en la relación entre cambio, expectativas y flexibilidad psicológica. Reflexiona sobre cómo podemos modificar nuestras respuestas sin abandonar nuestros valores.

Investigación personal · 8 minutos

Escoge una situación actual en la que necesites adaptarte.

Examina:

- ¿Qué parte de la situación ha cambiado?
- ¿A qué expectativa me estoy aferrando?
- ¿Qué aspectos puedo modificar?
- ¿Qué aspectos no dependen de mí?
- ¿Qué valor personal quiero mantener, aunque cambien las circunstancias?
- ¿Qué alternativa realista puedo probar?

Meditación · 5 minutos

Observa los pensamientos y sensaciones que aparecen cuando imaginas aceptar un cambio. No intentes eliminar la incomodidad. Permite que esté presente mientras vuelves a la respiración.

Integración escrita · 2 minutos

Escribe una alternativa concreta que puedas explorar ante ese cambio.`,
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

Objetivo: Reconocer cómo reaccionamos ante los cambios cotidianos y desarrollar la capacidad de ajustar nuestras respuestas sin perder de vista aquello que es importante para nosotros.

Estudio y contemplación filosófica · 5 minutos

Estudia el fragmento B12 de Heráclito y las aportaciones de Kashdan y Rottenberg sobre flexibilidad psicológica.

Contempla esta pregunta: ¿Cómo puedo permanecer fiel a mis valores sin exigir que la realidad permanezca igual?

Autoindagación e integración escrita · 5–10 minutos

Investiga tu relación con el cambio:

- ¿Qué situaciones me cuesta aceptar cuando no salen como esperaba?
- ¿Qué expectativas tiendo a mantener incluso cuando las circunstancias han cambiado?
- ¿Cuándo confundo perseverancia con rigidez?
- ¿En qué momentos adaptarme significa actuar con sabiduría?
- ¿Qué valores quiero conservar aunque cambien mis circunstancias?
- ¿Qué respuesta nueva puedo poner en práctica?

Registra tus conclusiones y una acción concreta, realista y respetuosa contigo mismo.`,
        },
        {
          kind: EditorialBlockKind.meditation,
          sortOrder: 1,
          title: 'Meditación guiada — 15 minutos',
          body: `Permanece en silencio observando el movimiento natural de las sensaciones, los pensamientos y las emociones. Reconoce que la experiencia cambia constantemente. No intentes controlar ese movimiento ni convertirlo en una obligación de aceptación. Descansa en la capacidad de observar y responder con conciencia.

Audio (15 min) — pendiente de entrega editorial.`,
        },
      ],
    },
  };
}
