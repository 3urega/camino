/**
 * Svadhisthana (programa 2) — día 19 editorial seed.
 * Ficha técnica cliente · etapa Integrar · DOC-03.2.
 */
import {
  EditorialBlockKind,
  EditorialModalitySlug,
  Prisma,
} from '@prisma/client';

export const SVADHISTHANA_DAY_19_TITLE =
  'Tratarte con amabilidad: desarrollar una relación compasiva contigo mismo';

export const SVADHISTHANA_DAY_19_ORDINAL = 19;

type ModalityCreate = Prisma.EditorialDayModalityCreateWithoutDayInput;
type BlockCreate = Prisma.EditorialContentBlockCreateWithoutModalityInput;

const AFFIRMATION_YO_SOY = `YO SOY AMABILIDAD, COMPRENSIÓN Y RESPETO HACIA MÍ MISMO.`;

function sharedBlocks(): BlockCreate[] {
  return [
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 0,
      title: 'Programa 2 · Svadhisthana',
      body: `Chakra sacro (segundo chakra), tradicionalmente asociado al elemento agua.

Día 19 de 21 · Etapa Integrar (días 15–21).`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 1,
      title: 'Etapa · Integrar',
      body: `Etapa 3 — Integrar (días 15–21).

Después de trabajar la sensibilidad y el cuidado hacia otras personas, hoy dirigimos esa misma capacidad de comprensión hacia nosotros mismos.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 2,
      title: 'Tema central',
      body: 'La autocompasión: aprender a tratarnos con comprensión, amabilidad y respeto, especialmente cuando cometemos errores o atravesamos dificultades.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 3,
      title: 'Objetivo del día',
      body: `Comprender que podemos reconocer nuestros errores, asumir responsabilidades y mejorar sin recurrir al desprecio, al castigo constante o a la autocrítica destructiva.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 4,
      title: 'Idea central',
      body: `A menudo somos capaces de comprender las dificultades de otras personas y ofrecerles palabras de apoyo, pero nos cuesta aplicar esa misma comprensión cuando somos nosotros quienes cometemos un error.

La autocompasión consiste en aprender a tratarnos con la misma humanidad y consideración que intentaríamos ofrecer a alguien a quien queremos.

No significa justificar nuestros comportamientos ni evitar responsabilidades. Significa reconocer nuestra imperfección sin convertirla en una razón para tratarnos mal.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 5,
      title: 'Enseñanza central',
      body: `Todos atravesamos momentos en los que nos equivocamos, no conseguimos lo que esperábamos o sentimos que no estamos a la altura.

En esas situaciones podemos reaccionar de diferentes maneras.

Podemos criticarnos duramente, compararnos con otras personas o repetirnos que deberíamos haberlo hecho mejor.

Pero también podemos detenernos, reconocer lo ocurrido y preguntarnos qué necesitamos para aprender y continuar.

Tratarse con amabilidad no significa decirnos que todo lo hacemos bien. Significa poder reconocer un error sin definirnos únicamente por él.

Tampoco significa evitar el esfuerzo ni renunciar a mejorar. Podemos responsabilizarnos de nuestras decisiones y, al mismo tiempo, tratarnos con respeto.

La autocompasión nos recuerda tres aspectos importantes:

Amabilidad: aprender a hablarnos con comprensión en lugar de atacarnos.

Humanidad compartida: recordar que equivocarse, sufrir y atravesar dificultades forma parte de la experiencia humana.

Atención consciente: reconocer lo que sentimos sin exagerarlo, negarlo ni identificarnos completamente con ello.

Hoy no vamos a buscar defectos ni a analizar nuestra historia. Vamos a practicar una forma más humana de acompañarnos.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 6,
      title: 'Enseñanzas filosóficas',
      body: `Primera enseñanza — Budismo: Mettā, la benevolencia

Fuente: Karaṇīya Mettā Sutta, Sutta Nipāta 1.8.

Este texto budista presenta la práctica de cultivar una actitud de benevolencia hacia todos los seres, deseando que puedan vivir felices y libres de sufrimiento.

La enseñanza invita a desarrollar una disposición interior libre de hostilidad y mala voluntad.

Aplicación al día:

Podemos aprender a dirigir también hacia nosotros mismos una actitud de benevolencia. Reconocer nuestras dificultades sin despreciarnos y desearnos bienestar forma parte de una relación más consciente con nuestra propia experiencia.

Precisión: el texto enseña una benevolencia universal; no formula el concepto psicológico moderno de autocompasión. Aplicarlo específicamente al cuidado hacia uno mismo es una adaptación pedagógica de esa actitud.

Segunda enseñanza — Psicología: autocompasión

Autora y fuente: Kristin D. Neff (2003), “Self-Compassion: An Alternative Conceptualization of a Healthy Attitude Toward Oneself”, Self and Identity, 2(2), 85–101.

Neff propone comprender la autocompasión a través de tres componentes:

Amabilidad hacia uno mismo frente a la autocrítica excesiva.

Reconocimiento de la humanidad compartida, entendiendo que las dificultades no nos convierten en personas aisladas o defectuosas.

Atención consciente a las emociones difíciles, sin negarlas ni quedar completamente absorbidos por ellas.

Aplicación al día:

Cuando cometamos un error o atravesemos una dificultad, podemos reconocer lo que sentimos, recordar que la imperfección forma parte de la experiencia humana y elegir una respuesta constructiva hacia nosotros mismos.

Precisión: la autocompasión no equivale a autocomplacencia, falta de responsabilidad ni aprobación de cualquier conducta. Es una actitud de cuidado que permite afrontar las dificultades sin añadir sufrimiento innecesario.`,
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
      body: `Las respuestas se guardan en tu diario personal (Programa 2, Día 19).

1. ¿Cómo me trato cuando cometo un error?
2. ¿Soy capaz de reconocer mis dificultades sin definirme únicamente por ellas?
3. ¿Qué diferencia hay entre responsabilizarme y castigarme?
4. ¿Qué palabras necesito aprender a ofrecerme cuando atravieso un momento difícil?

Las preguntas son comunes a los cuatro niveles. La profundidad de las respuestas dependerá del nivel elegido.`,
    },
    {
      kind: EditorialBlockKind.challenge,
      sortOrder: 9,
      title: 'Reto de integración — Reformular la autocrítica con amabilidad',
      body: `Hoy presta atención a cómo te hablas cuando algo no sale como esperabas.

Si aparece una crítica hacia ti mismo, haz una pausa y reformúlala de una manera más amable y constructiva.

Por ejemplo:

En lugar de «Siempre lo hago todo mal», puedes decirte: «Esta vez no ha salido como esperaba. Puedo aprender y volver a intentarlo».

No se trata de engañarte ni de justificar tus errores, sino de aprender a corregir sin maltratarte.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 10,
      title: 'Integración y mensaje de cierre',
      body: `Hemos aprendido a reconocer emociones, disfrutar de la vida, compartir la alegría y cuidar a otras personas.

Ahora necesitamos recordar que nosotros también merecemos ese cuidado.

No somos perfectos, y no necesitamos serlo para tratarnos con dignidad y respeto.

Podemos reconocer nuestros errores, aprender de ellos y continuar creciendo sin convertir cada dificultad en un motivo para rechazarnos.

La compasión también empieza en la relación que mantenemos con nosotros mismos.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 11,
      title: 'Referencias y fuentes',
      body: `- Sutta Nipāta 1.8, Karaṇīya Mettā Sutta. Enseñanza budista sobre la benevolencia universal.
- 
- Neff, K. D. (2003). “Self-Compassion: An Alternative Conceptualization of a Healthy Attitude Toward Oneself”. Self and Identity, 2(2), 85–101. DOI: 10.1080/15298860309032.`,
    },
  ];
}

export function buildSvadhisthanaDay19ModalitiesCreate(): ModalityCreate[] {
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

Objetivo: Comprender que podemos reconocer nuestros errores, asumir responsabilidades y mejorar sin recurrir al desprecio, al castigo constante o a la autocrítica destructiva.

1. Dedica un minuto a recordar una situación reciente en la que hayas cometido un error o te hayas sentido frustrado contigo mismo.

2. Durante dos minutos, piensa qué le dirías a una persona querida si estuviera viviendo esa misma situación.

3. Dedica dos minutos a ofrecerte esas mismas palabras de comprensión.

No tienes que convencerte de nada. Simplemente practica una forma diferente de hablarte.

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

Objetivo: Comprender que podemos reconocer nuestros errores, asumir responsabilidades y mejorar sin recurrir al desprecio, al castigo constante o a la autocrítica destructiva.

3 minutos — Enseñanza y reflexión: comprende la diferencia entre autocompasión, autocomplacencia y autocrítica destructiva.
5 minutos — Ejercicio: escribe una situación en la que hayas sido demasiado duro contigo mismo. Después completa:
  - Lo que ocurrió fue…
  - Lo que sentí fue…
  - Algo que puedo aprender es…
  - Una forma más amable y responsable de tratarme sería…
2 minutos — Meditación guiada: lleva la atención hacia ti mismo y repite mentalmente una frase de benevolencia, como: «Que pueda tratarme con comprensión y respeto».`,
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

Objetivo: Comprender que podemos reconocer nuestros errores, asumir responsabilidades y mejorar sin recurrir al desprecio, al castigo constante o a la autocrítica destructiva.

5 minutos — Estudio: profundiza en la enseñanza budista de mettā y en los tres componentes de la autocompasión propuestos por Kristin Neff.
8 minutos — Autoindagación escrita:
  - ¿Cómo me hablo cuando cometo un error?
  - ¿Me exijo una perfección que no exigiría a otras personas?
  - ¿Puedo reconocer mis responsabilidades sin despreciarme?
  - ¿Qué significa para mí aceptar mi humanidad?
  - ¿Qué cambiaría si aprendiera a tratarme con mayor comprensión?
5 minutos — Meditación: reconoce tu experiencia presente con amabilidad. Si aparecen pensamientos de crítica, obsérvalos sin luchar contra ellos y vuelve a una actitud de comprensión.
2 minutos — Integración escrita: formula una frase que quieras recordar cuando atravieses una dificultad.`,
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

Objetivo: Comprender que podemos reconocer nuestros errores, asumir responsabilidades y mejorar sin recurrir al desprecio, al castigo constante o a la autocrítica destructiva.

5 minutos — Estudio contemplativo: profundiza en mettā y en la propuesta psicológica de autocompasión. Reflexiona sobre la diferencia entre responsabilizarse de la propia vida y castigarse por ser imperfecto.
5–10 minutos — Autoindagación: explora tu relación con la exigencia, el error y la autocrítica. Observa si tu manera de tratarte te ayuda a crecer o te mantiene en el rechazo personal. Escribe qué significaría acompañarte con honestidad y amabilidad, sin justificar aquello que necesite ser corregido. No es necesario buscar recuerdos dolorosos.
15 minutos — Meditación contemplativa: comienza reconociendo tu propia presencia y humanidad. Cultiva una actitud de benevolencia hacia ti mismo, deseando bienestar, claridad y fortaleza para afrontar las dificultades. Si aparece incomodidad, no fuerces sentimientos de amor hacia ti: permite que la práctica sea sencilla y respetuosa.`,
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
