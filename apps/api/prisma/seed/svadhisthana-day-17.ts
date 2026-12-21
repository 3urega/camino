/**
 * Svadhisthana (programa 2) — día 17 editorial seed.
 * Ficha técnica cliente · etapa Integrar · DOC-03.2.
 */
import {
  EditorialBlockKind,
  EditorialModalitySlug,
  Prisma,
} from '@prisma/client';

export const SVADHISTHANA_DAY_17_TITLE =
  'Transformar la sensibilidad en cuidado: desarrollar empatía y compasión';

export const SVADHISTHANA_DAY_17_ORDINAL = 17;

type ModalityCreate = Prisma.EditorialDayModalityCreateWithoutDayInput;
type BlockCreate = Prisma.EditorialContentBlockCreateWithoutModalityInput;

const AFFIRMATION_YO_SOY = `YO SOY SENSIBILIDAD, COMPASIÓN Y CUIDADO CONSCIENTE.`;

function sharedBlocks(): BlockCreate[] {
  return [
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 0,
      title: 'Programa 2 · Svadhisthana',
      body: `Chakra sacro (segundo chakra), tradicionalmente asociado al elemento agua.

Día 17 de 21 · Etapa Integrar (días 15–21).`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 1,
      title: 'Etapa · Integrar',
      body: `Etapa 3 — Integrar (días 15–21).

Continuamos integrando nuestro mundo emocional. Hoy llevamos la sensibilidad más allá de nuestra experiencia individual y exploramos cómo puede convertirse en una forma consciente de cuidado hacia los demás.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 2,
      title: 'Tema central',
      body: 'Desarrollar empatía y compasión, aprendiendo a reconocer las necesidades de otras personas y responder de una manera humana y constructiva.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 3,
      title: 'Objetivo del día',
      body: `Comprender la diferencia entre intentar comprender lo que otra persona siente, compartir su experiencia emocional y ofrecer una respuesta de cuidado. Aprender que acompañar no significa absorber ni solucionar todos los problemas de los demás.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 4,
      title: 'Idea central',
      body: `La sensibilidad nos permite acercarnos a la experiencia de otras personas. Pero para que se convierta en cuidado necesita ir acompañada de escucha, comprensión y una respuesta consciente.

Podemos estar cerca de alguien que sufre sin tener que experimentar exactamente lo mismo que esa persona ni asumir toda su carga emocional.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 5,
      title: 'Enseñanza central',
      body: `Cuando alguien cercano atraviesa un momento difícil, podemos sentir su tristeza, preocuparnos por su situación o desear ayudarle.

Sin embargo, no siempre sabemos cómo hacerlo.

A veces intentamos solucionar rápidamente lo que le ocurre. Otras veces nos identificamos tanto con su dolor que terminamos sintiéndonos desbordados.

La empatía comienza cuando hacemos el esfuerzo de comprender la experiencia de otra persona desde su perspectiva, sin dar por hecho que sabemos exactamente lo que siente.

La compasión añade una disposición a responder ante su sufrimiento con sensibilidad y cuidado.

No siempre podremos cambiar lo que le sucede a alguien. En ocasiones, lo más valioso será escuchar, respetar su proceso, ofrecer ayuda concreta o simplemente estar presentes.

También debemos reconocer nuestros propios límites. Cuidar a los demás no significa olvidarnos de nosotros mismos ni asumir responsabilidades que no nos corresponden.

La sensibilidad madura no consiste en sentirlo todo como propio, sino en poder acercarnos al otro sin perder nuestra estabilidad.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 6,
      title: 'Enseñanzas filosóficas',
      body: `Primera enseñanza — Filosofía griega: la amistad y el bien del otro

Autor y fuente: Aristóteles, Ética a Nicómaco, libros VIII y IX, especialmente VIII.2–3.

Aristóteles distingue distintas formas de amistad y considera especialmente valiosa aquella en la que las personas desean el bien de la otra por quien es, no solamente por la utilidad o el placer que proporciona.

Esta perspectiva permite reflexionar sobre una relación en la que el cuidado no se reduce a obtener algo a cambio, sino que incluye interesarse genuinamente por el bienestar de la otra persona.

Aplicación al día:

Podemos preguntarnos si escuchamos y acompañamos a los demás desde un interés auténtico por su bienestar, respetando su libertad y sin convertir su proceso en una tarea que debamos controlar.

Precisión: Aristóteles analiza la amistad y la reciprocidad; no formula una teoría psicológica moderna de la empatía. La conexión con el acompañamiento emocional es una aplicación pedagógica.

Segunda enseñanza — Psicología: preocupación empática y motivación para ayudar

Autor y fuente: C. Daniel Batson (1991), The Altruism Question: Toward a Social-Psychological Answer. Lawrence Erlbaum Associates.

Batson investigó la relación entre la preocupación empática por otra persona y la motivación para ayudarla. Su trabajo contribuye a comprender que la preocupación por el bienestar ajeno puede impulsar conductas de ayuda.

Aplicación al día:

Cuando alguien comparte una dificultad, podemos intentar comprender su situación y preguntarnos qué tipo de ayuda sería realmente útil para esa persona, en lugar de actuar únicamente desde nuestra propia incomodidad ante su sufrimiento.

Precisión: la investigación de Batson se centra en la motivación altruista y la preocupación empática; no demuestra que toda ayuda sea desinteresada ni que la empatía garantice una respuesta adecuada.`,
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
      body: `Las respuestas se guardan en tu diario personal (Programa 2, Día 17).

1. ¿Cómo suelo reaccionar ante el sufrimiento de otras personas?
2. ¿Soy capaz de escuchar sin juzgar ni intentar solucionar inmediatamente?
3. ¿Me cuesta distinguir entre acompañar y hacerme responsable de lo que siente otra persona?
4. ¿Qué significa para mí cuidar sin perder mi propio equilibrio?

Las preguntas son comunes a los cuatro niveles. La profundidad de las respuestas dependerá del nivel elegido.`,
    },
    {
      kind: EditorialBlockKind.challenge,
      sortOrder: 9,
      title: 'Reto de integración — Un gesto de cuidado consciente',
      body: `Hoy ofrece a alguien un gesto de cuidado consciente.

Puede ser escuchar con atención, preguntar cómo está, ofrecer una ayuda concreta o acompañar sin necesidad de dar consejos.

Respeta lo que la otra persona necesite y recuerda que ayudar también puede significar reconocer que no está en tus manos resolverlo todo.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 10,
      title: 'Integración y mensaje de cierre',
      body: `Nuestra sensibilidad puede convertirse en una fuente de conexión cuando aprendemos a acercarnos a los demás con respeto y humanidad.

No necesitamos absorber el sufrimiento ajeno para demostrar que nos importa. Tampoco necesitamos tener todas las respuestas.

A veces, cuidar significa escuchar. Otras veces, ayudar. Y en ocasiones, respetar el espacio y el camino de la otra persona.

La compasión nos acerca a los demás sin exigirnos dejar de estar presentes para nosotros mismos.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 11,
      title: 'Referencias y fuentes',
      body: `- Aristóteles. Ética a Nicómaco, libros VIII y IX, especialmente VIII.2–3. Amistad, reciprocidad y deseo del bien del otro.
- 
- Batson, C. D. (1991). The Altruism Question: Toward a Social-Psychological Answer. Lawrence Erlbaum Associates.`,
    },
  ];
}

export function buildSvadhisthanaDay17ModalitiesCreate(): ModalityCreate[] {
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

Objetivo: Comprender la diferencia entre intentar comprender lo que otra persona siente, compartir su experiencia emocional y ofrecer una respuesta de cuidado. Aprender que acompañar no significa absorber ni solucionar todos los problemas de los demás.

1. Dedica un minuto a pensar en alguien de tu entorno que pueda necesitar atención o apoyo.

2. Durante dos minutos, imagina cómo podrías escucharle sin interrumpir ni intentar solucionar inmediatamente su situación.

3. Dedica dos minutos a pensar en un gesto sencillo y respetuoso que puedas ofrecerle.

No necesitas intervenir si esa persona no desea ayuda.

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

Objetivo: Comprender la diferencia entre intentar comprender lo que otra persona siente, compartir su experiencia emocional y ofrecer una respuesta de cuidado. Aprender que acompañar no significa absorber ni solucionar todos los problemas de los demás.

3 minutos — Enseñanza y reflexión: comprende la diferencia entre empatía, compasión y responsabilidad por los problemas ajenos.
5 minutos — Ejercicio: recuerda una situación en la que alguien te haya contado una dificultad. Reflexiona sobre cómo reaccionaste y cómo podrías haber escuchado mejor. Después, imagina una respuesta que respete las necesidades de esa persona.
2 minutos — Meditación guiada: dirige una actitud de amabilidad hacia alguien que esté atravesando una dificultad, sin intentar cargar con su sufrimiento.`,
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

Objetivo: Comprender la diferencia entre intentar comprender lo que otra persona siente, compartir su experiencia emocional y ofrecer una respuesta de cuidado. Aprender que acompañar no significa absorber ni solucionar todos los problemas de los demás.

5 minutos — Estudio: profundiza en la amistad aristotélica y en la investigación de Batson sobre preocupación empática y ayuda.
8 minutos — Autoindagación escrita:
  - ¿Cómo reacciono cuando alguien cercano sufre?
  - ¿Escucho para comprender o para responder rápidamente?
  - ¿Me cuesta respetar que otras personas vivan sus procesos a su manera?
  - ¿En qué ocasiones intento solucionar problemas que no me corresponden?
  - ¿Cómo puedo ofrecer cuidado sin descuidarme?
5 minutos — Meditación: recuerda a una persona y contempla su humanidad, sus dificultades y su libertad. Cultiva el deseo de que pueda encontrar bienestar, sin asumir que tienes que resolver su situación.
2 minutos — Integración escrita: concreta una manera de acompañar con más atención y respeto.`,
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

Objetivo: Comprender la diferencia entre intentar comprender lo que otra persona siente, compartir su experiencia emocional y ofrecer una respuesta de cuidado. Aprender que acompañar no significa absorber ni solucionar todos los problemas de los demás.

5 minutos — Estudio contemplativo: profundiza en la amistad como deseo del bien del otro y en la relación entre preocupación empática y motivación para ayudar.
5–10 minutos — Autoindagación: explora tu manera de acompañar a las personas. Observa si confundes amor con responsabilidad absoluta, si necesitas sentirte imprescindible o si te cuesta aceptar que no siempre puedes ayudar. Escribe qué significa para ti cuidar sin controlar y acompañar sin perder tu centro.
15 minutos — Meditación contemplativa: comienza reconociendo tu propia experiencia humana y tus necesidades. Después, dirige una actitud de benevolencia hacia una persona cercana, deseando que encuentre bienestar y apoyo. Amplía gradualmente esa actitud a otras personas, manteniendo la conciencia de tus propios límites. No fuerces emociones ni recuerdos.`,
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
