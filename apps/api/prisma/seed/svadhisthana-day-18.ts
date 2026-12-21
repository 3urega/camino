/**
 * Svadhisthana (programa 2) — día 18 editorial seed.
 * Ficha técnica cliente · etapa Integrar · DOC-03.2.
 */
import {
  EditorialBlockKind,
  EditorialModalitySlug,
  Prisma,
} from '@prisma/client';

export const SVADHISTHANA_DAY_18_TITLE =
  'Cultivar la gratitud: reconocer lo que nutre nuestra vida';

export const SVADHISTHANA_DAY_18_ORDINAL = 18;

type ModalityCreate = Prisma.EditorialDayModalityCreateWithoutDayInput;
type BlockCreate = Prisma.EditorialContentBlockCreateWithoutModalityInput;

const AFFIRMATION_YO_SOY = `YO SOY CONCIENCIA PARA RECONOCER Y VALORAR LO QUE DA SENTIDO A MI VIDA.`;

function sharedBlocks(): BlockCreate[] {
  return [
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 0,
      title: 'Programa 2 · Svadhisthana',
      body: `Chakra sacro (segundo chakra), tradicionalmente asociado al elemento agua.

Día 18 de 21 · Etapa Integrar (días 15–21).`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 1,
      title: 'Etapa · Integrar',
      body: `Etapa 3 — Integrar (días 15–21).

Seguimos llevando el aprendizaje emocional a nuestra vida cotidiana. Después de trabajar la alegría compartida y la sensibilidad hacia los demás, hoy aprenderemos a reconocer y valorar aquello que contribuye a nuestro bienestar.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 2,
      title: 'Tema central',
      body: 'La gratitud consciente: reconocer las experiencias, personas y circunstancias que aportan valor a nuestra vida.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 3,
      title: 'Objetivo del día',
      body: `Desarrollar la capacidad de reconocer y apreciar lo positivo que forma parte de nuestra experiencia cotidiana, sin negar las dificultades ni convertir la gratitud en una obligación.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 4,
      title: 'Idea central',
      body: `La gratitud no consiste en pensar que todo está bien ni en conformarnos con cualquier situación.

Consiste en aprender a reconocer aquello que tiene valor para nosotros y que, en ocasiones, damos por sentado.

Podemos agradecer una relación, una oportunidad, un aprendizaje o un momento de tranquilidad. También podemos reconocer que hemos aprendido algo de determinadas experiencias difíciles, sin tener que considerar que el sufrimiento era necesario ni agradecer el daño recibido.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 5,
      title: 'Enseñanza central',
      body: `A menudo nuestra atención se dirige hacia lo que falta, lo que deseamos conseguir o aquello que nos preocupa.

Es natural querer mejorar nuestra vida, pero cuando nuestra atención permanece únicamente en lo que todavía no tenemos, podemos dejar de reconocer lo que ya forma parte de ella.

La gratitud nos invita a detenernos y observar.

Quizá hay personas que nos acompañan, experiencias que nos hacen crecer, oportunidades que hemos recibido o pequeños momentos cotidianos que nos proporcionan bienestar.

No siempre podemos elegir todas las circunstancias de nuestra vida, pero sí podemos aprender a prestar atención a aquello que merece ser valorado.

La gratitud tampoco significa agradecer el daño recibido, justificar una injusticia o permanecer en una situación perjudicial.

Podemos reconocer lo bueno que existe en nuestra vida y, al mismo tiempo, admitir aquello que necesitamos cambiar.

Cuando la gratitud es auténtica, no nos obliga a estar felices. Nos ayuda a mirar nuestra experiencia con mayor amplitud.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 6,
      title: 'Enseñanzas filosóficas',
      body: `Primera enseñanza — Yoga y filosofía hindú: Santosha, el contentamiento

Autor y fuente: Patañjali, Yoga Sutras, II.42.

En este aforismo se afirma que del contentamiento (santosha) surge una felicidad o satisfacción profunda.

Santosha forma parte de los niyamas, las observancias personales del yoga. Invita a desarrollar una actitud de aceptación y satisfacción interior, sin depender constantemente de conseguir algo más.

Aplicación al día:

Podemos seguir teniendo objetivos y deseos de mejora sin vivir permanentemente insatisfechos con nuestra situación actual.

La práctica consiste en reconocer aquello que ya tiene valor en nuestra vida y aprender a apreciarlo.

Precisión: santosha y gratitud no son conceptos idénticos. El primero se refiere al contentamiento; su relación con la capacidad de valorar lo que tenemos es una aplicación pedagógica. No significa pasividad, resignación ni renunciar a mejorar las circunstancias que necesitan cambiar.

Segunda enseñanza — Psicología: gratitud y bienestar subjetivo

Autores y fuente: Robert A. Emmons y Michael E. McCullough (2003), “Counting Blessings Versus Burdens: An Experimental Investigation of Gratitude and Subjective Well-Being in Daily Life”, Journal of Personality and Social Psychology, 84(2), 377–389.

Estos investigadores estudiaron los efectos de prestar atención y registrar experiencias por las que las personas se sentían agradecidas.

Sus resultados mostraron mejoras en algunos indicadores de bienestar en los grupos que practicaban la gratitud, aunque los efectos no fueron iguales en todas las medidas.

Aplicación al día:

Dedicar unos minutos a reconocer aquello que valoramos puede ayudarnos a ampliar nuestra atención y tomar mayor conciencia de los aspectos positivos de nuestra vida.

Precisión: el estudio no demuestra que la gratitud elimine el sufrimiento, mejore necesariamente todas las dimensiones de la salud ni funcione igual para todas las personas. La práctica no debe utilizarse para invalidar emociones desagradables.`,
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
      body: `Las respuestas se guardan en tu diario personal (Programa 2, Día 18).

1. ¿Qué aspectos de mi vida suelo dar por sentado?
2. ¿Qué personas o experiencias han aportado algo valioso a mi camino?
3. ¿Puedo agradecer lo bueno sin negar lo que me gustaría cambiar?
4. ¿Cómo puedo expresar mi gratitud de una manera concreta?

Las preguntas son comunes a los cuatro niveles. La profundidad de las respuestas dependerá del nivel elegido.`,
    },
    {
      kind: EditorialBlockKind.challenge,
      sortOrder: 9,
      title: 'Reto de integración — Reconocer y expresar gratitud',
      body: `Hoy identifica tres cosas que valores de tu vida y expresa tu agradecimiento por una de ellas.

Puedes hacerlo mediante una conversación, un mensaje, un gesto o simplemente dedicando un momento a reconocer su importancia.

Procura que sea un gesto sincero y concreto, no una obligación.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 10,
      title: 'Integración y mensaje de cierre',
      body: `La gratitud nos ayuda a descubrir que nuestra vida no está formada únicamente por aquello que nos falta o que todavía deseamos conseguir.

También está formada por experiencias, personas y pequeños momentos que merecen ser reconocidos.

Podemos seguir creciendo, cambiar lo que sea necesario y perseguir nuestros objetivos sin dejar de apreciar el camino que estamos recorriendo.

Agradecer no significa que todo sea perfecto. Significa aprender a reconocer aquello que tiene valor en medio de nuestra vida real.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 11,
      title: 'Referencias y fuentes',
      body: `- Patañjali. Yoga Sutras, II.42. Santosha o contentamiento.
- 
- Emmons, R. A. y McCullough, M. E. (2003). “Counting Blessings Versus Burdens: An Experimental Investigation of Gratitude and Subjective Well-Being in Daily Life”. Journal of Personality and Social Psychology, 84(2), 377–389. DOI: 10.1037/0022-3514.84.2.377.`,
    },
  ];
}

export function buildSvadhisthanaDay18ModalitiesCreate(): ModalityCreate[] {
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

Objetivo: Desarrollar la capacidad de reconocer y apreciar lo positivo que forma parte de nuestra experiencia cotidiana, sin negar las dificultades ni convertir la gratitud en una obligación.

1. Dedica un minuto a pensar en algo sencillo que hayas disfrutado recientemente.

2. Durante dos minutos, recuerda a una persona, experiencia o circunstancia que haya aportado algo bueno a tu vida.

3. Dedica dos minutos a expresar mentalmente por qué lo valoras.

No busques grandes acontecimientos. Puede ser algo tan sencillo como una conversación, un paseo o un momento de descanso.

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

Objetivo: Desarrollar la capacidad de reconocer y apreciar lo positivo que forma parte de nuestra experiencia cotidiana, sin negar las dificultades ni convertir la gratitud en una obligación.

3 minutos — Enseñanza y reflexión: comprende la diferencia entre gratitud auténtica, conformismo y obligación de sentirse bien.
5 minutos — Ejercicio: escribe tres cosas que valores de tu vida actual. Junto a cada una, explica brevemente por qué es importante para ti. Pueden ser personas, oportunidades, experiencias o aspectos cotidianos.
2 minutos — Meditación guiada: lleva la atención a una de esas experiencias y permite que aparezca una sensación de aprecio, sin forzarla.`,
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

Objetivo: Desarrollar la capacidad de reconocer y apreciar lo positivo que forma parte de nuestra experiencia cotidiana, sin negar las dificultades ni convertir la gratitud en una obligación.

5 minutos — Estudio: profundiza en santosha y en la investigación psicológica sobre gratitud y bienestar.
8 minutos — Reflexión escrita:
  - ¿Qué aspectos de mi vida suelo dar por sentado?
  - ¿Qué personas han contribuido positivamente a mi camino?
  - ¿Qué experiencias cotidianas merecen más atención?
  - ¿Puedo reconocer lo bueno sin negar aquello que necesito cambiar?
  - ¿Qué diferencia hay entre desear mejorar y vivir permanentemente insatisfecho?
5 minutos — Meditación: contempla tres aspectos de tu vida que valores. Permite que surja el agradecimiento de forma natural, sin obligarte a sentir nada concreto.
2 minutos — Integración escrita: elige una manera de expresar o llevar a la práctica tu gratitud.`,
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

Objetivo: Desarrollar la capacidad de reconocer y apreciar lo positivo que forma parte de nuestra experiencia cotidiana, sin negar las dificultades ni convertir la gratitud en una obligación.

5 minutos — Estudio contemplativo: profundiza en santosha y en la relación entre atención, gratitud y bienestar. Reflexiona sobre cómo valorar el presente sin renunciar al crecimiento.
5–10 minutos — Autoindagación: escribe sobre tu relación con la satisfacción y el agradecimiento. Explora si tu atención está demasiado centrada en lo que falta, si reconoces el apoyo recibido y si puedes agradecer sin idealizar tu vida. No es necesario reinterpretar experiencias dolorosas como algo positivo.
15 minutos — Meditación contemplativa: permanece en silencio y observa tu experiencia presente. Reconoce las personas, circunstancias y oportunidades que han contribuido a tu vida. Deja que aparezca una actitud de aprecio sin aferrarte a ningún recuerdo ni exigir una emoción determinada.`,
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
