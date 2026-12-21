/**
 * Svadhisthana (programa 2) — día 21 editorial seed.
 * Ficha técnica cliente · etapa Integrar · DOC-03.2.
 */
import {
  EditorialBlockKind,
  EditorialModalitySlug,
  Prisma,
} from '@prisma/client';

export const SVADHISTHANA_DAY_21_TITLE =
  'Integrar y continuar: vivir con sensibilidad, libertad y creatividad';

export const SVADHISTHANA_DAY_21_ORDINAL = 21;

type ModalityCreate = Prisma.EditorialDayModalityCreateWithoutDayInput;
type BlockCreate = Prisma.EditorialContentBlockCreateWithoutModalityInput;

const AFFIRMATION_YO_SOY = `YO SOY sensibilidad, creatividad y libertad.

Me permito sentir, disfrutar, expresarme y evolucionar.

Confío en mi capacidad de adaptarme a la vida sin perder mi esencia.`;

function sharedBlocks(): BlockCreate[] {
  return [
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 0,
      title: 'Programa 2 · Svadhisthana',
      body: `Chakra sacro (segundo chakra), tradicionalmente asociado al elemento agua.

Día 21 de 21 · Cierre del programa Svadhisthana.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 1,
      title: 'Etapa · Integrar',
      body: `Etapa 3 — Integrar (días 15–21). Cierre del programa Svadhisthana.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 2,
      title: 'Tema central',
      body: 'Integrar lo aprendido sobre nuestro mundo emocional, los deseos, el disfrute, la creatividad, las relaciones y la capacidad de adaptarnos a la vida.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 3,
      title: 'Objetivo del día',
      body: `Integrar los aprendizajes de los 21 días y comprender que vivir en contacto con nuestro mundo interior no significa dejarnos dominar por él.

Aprender a escuchar lo que sentimos, disfrutar de las experiencias, expresar nuestra creatividad, relacionarnos con autenticidad y adaptarnos a los cambios sin perder nuestra autonomía.

Cerrar el programa con una experiencia de integración que invite a continuar aplicando lo aprendido en la vida cotidiana.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 4,
      title: 'Idea central',
      body: `La sensibilidad nos permite estar en contacto con la vida; la conciencia nos ayuda a comprender lo que vivimos; y la libertad nos permite elegir cómo expresarlo.

No necesitamos controlar cada emoción, perseguir constantemente el placer ni tener siempre una respuesta para todo. Podemos aprender a vivir con mayor apertura, creatividad y equilibrio.

El propósito de este recorrido no es convertirnos en personas que nunca sienten malestar o que siempre están bien, sino desarrollar una relación más consciente, flexible y auténtica con nuestra experiencia.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 5,
      title: 'Enseñanza central',
      body: `Durante estos 21 días hemos explorado diferentes aspectos de nuestra vida interior.

Hemos aprendido a reconocer las emociones y observar cómo influyen en nuestra manera de interpretar las situaciones. También hemos reflexionado sobre los deseos, las motivaciones, el disfrute, la creatividad, las relaciones, los límites, la gratitud, la autocompasión y la importancia de construir pequeñas prácticas de cuidado.

Ahora llega el momento de integrar.

Integrar no significa recordar todas las lecciones ni intentar aplicarlas perfectamente. Significa permitir que lo aprendido forme parte de nuestra manera de vivir.

Podemos sentir alegría sin aferrarnos a ella, experimentar tristeza sin identificarnos completamente con ella, disfrutar sin caer en la búsqueda constante de placer, crear sin necesitar aprobación y relacionarnos sin renunciar a nuestra propia identidad.

También podemos cambiar de opinión, descubrir nuevos intereses y permitirnos evolucionar.

La vida no siempre sigue nuestros planes. La madurez no consiste en controlar cada circunstancia, sino en aprender a responder con conciencia y flexibilidad.

Svadhisthana nos invita simbólicamente a recuperar la capacidad de sentir, disfrutar, crear y fluir con la vida, sin perder nuestro centro.

Este programa termina aquí, pero su verdadero sentido comienza cuando llevamos lo aprendido a nuestra vida cotidiana.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 6,
      title: 'Enseñanzas filosóficas',
      body: `Primera enseñanza: Taoísmo — Lao-Tsé

Fuente: Tao Te Ching, capítulo 40.

Enseñanza original: el texto presenta el retorno como movimiento del Tao y la debilidad, suavidad o flexibilidad como una de sus formas de actuar. También expone la relación entre el ser y el no-ser.

Relación con el tema: el capítulo no habla directamente de emociones ni de adaptación psicológica. Sin embargo, podemos establecer una reflexión a partir de su contenido: la vida no tiene por qué entenderse como un movimiento rígido y siempre lineal. Hay momentos para avanzar, otros para detenernos, revisar y cambiar de dirección.

Aplicación: integrar lo aprendido también significa permitirnos evolucionar, revisar nuestras decisiones y adaptarnos a nuevas circunstancias sin renunciar a nuestros valores.

Precisión: la relación entre el capítulo 40 y la adaptación personal es una interpretación pedagógica contemporánea. No debe atribuirse directamente a Lao-Tsé una teoría sobre la adaptación emocional.

Segunda enseñanza: Psicología — Barbara L. Fredrickson

Fuente: Fredrickson, B. L. (2001). “The Role of Positive Emotions in Positive Psychology: The Broaden-and-Build Theory of Positive Emotions”. American Psychologist, 56(3), 218–226.

Enseñanza: la teoría de ampliación y construcción propone que algunas emociones positivas pueden ampliar temporalmente nuestros repertorios de pensamiento y acción, y contribuir a desarrollar recursos personales duraderos.

Relación con el tema: las emociones agradables, la curiosidad, la alegría, el interés y el disfrute también forman parte de nuestro desarrollo. No debemos limitar el trabajo emocional a identificar y gestionar experiencias desagradables.

Aplicación: dar espacio a experiencias que despierten curiosidad, disfrute, conexión y creatividad puede enriquecer nuestra vida y ampliar nuestras posibilidades de actuar.

Precisión: esta teoría no afirma que debamos estar siempre felices ni que las emociones positivas solucionen por sí solas las dificultades. Tampoco significa que todas las experiencias agradables produzcan necesariamente los mismos efectos.`,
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
      body: `Las respuestas se guardan en tu diario personal (Programa 2, Día 21).

1. ¿Qué aprendizaje de estos 21 días considero más valioso?
2. ¿Qué quiero seguir cultivando en mi manera de sentir, disfrutar y relacionarme?
3. ¿Qué lugar quiero dar a la creatividad y a la espontaneidad en mi vida?
4. ¿Qué pequeña acción concreta puedo incorporar para mantener vivo lo aprendido?

Las preguntas son comunes a los cuatro niveles. La profundidad de las respuestas dependerá del nivel elegido.`,
    },
    {
      kind: EditorialBlockKind.challenge,
      sortOrder: 9,
      title: 'Reto de integración — Disfrutar, crear o conectar conscientemente',
      body: `Elige una actividad que te permita disfrutar, crear o conectar con algo que te haga sentir vivo.

Realízala conscientemente, sin prisas y sin convertirla en una obligación.

Al terminar, observa cómo has vivido la experiencia.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 10,
      title: 'Integración y mensaje de cierre',
      body: `Has completado los 21 días de Svadhisthana.

Durante este recorrido has explorado tu mundo emocional, tus deseos, tu capacidad de disfrutar, tu creatividad y tu manera de relacionarte contigo mismo y con los demás.

No necesitas haberlo comprendido todo ni haber transformado cada aspecto de tu vida.

El autoconocimiento no es una carrera ni un destino al que se llega de una vez para siempre.

Lo importante es que puedas continuar viviendo con mayor sensibilidad, apertura y conciencia.

Recuerda:

Sentir no significa perder el control.

Disfrutar no significa depender del placer.

Adaptarse no significa renunciar a uno mismo.

Crear no significa tener que demostrar nada.

Relacionarse no significa dejar de ser uno mismo.

Lleva contigo aquello que te haya resultado útil y permite que siga evolucionando con tu experiencia.

El verdadero aprendizaje comienza cuando dejas de limitarlo a una lección y empiezas a vivirlo.

Con este día concluye el programa de Svadhisthana.

El siguiente paso del camino será Manipura: la voluntad, la determinación y la capacidad de dirigir nuestra propia vida.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 11,
      title: 'Referencias y fuentes',
      body: `- Lao-Tsé. Tao Te Ching, capítulo 40. Texto taoísta clásico. Las traducciones pueden variar.
- 
- Fredrickson, B. L. (2001). “The Role of Positive Emotions in Positive Psychology: The Broaden-and-Build Theory of Positive Emotions”. American Psychologist, 56(3), 218–226.`,
    },
  ];
}

export function buildSvadhisthanaDay21ModalitiesCreate(): ModalityCreate[] {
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

Objetivo: Integrar los aprendizajes de los 21 días y comprender que vivir en contacto con nuestro mundo interior no significa dejarnos dominar por él.

Aprender a escuchar lo que sentimos, disfrutar de las experiencias, expresar nuestra creatividad, relacionarnos con autenticidad y adaptarnos a los cambios sin perder nuestra autonomía.

Cerrar el programa con una experiencia de integración que invite a continuar aplicando lo aprendido en la vida cotidiana.

1. Reflexión breve — 2 minutos.

2. Ejercicio práctico — 3 minutos.

Objetivo: reconocer lo que nos llevamos del programa de una manera sencilla y positiva.

Piensa en estos 21 días y completa mentalmente estas tres frases:

Elige una pequeña experiencia que te haga sentir bien y que puedas incorporar a tu vida cotidiana. Puede ser escuchar música, bailar, pasear, cocinar, dibujar, compartir tiempo con alguien o disfrutar de un momento de tranquilidad.

Decide cuándo vas a realizarla y comprométete a reservarle ese espacio.

No necesitas cambiar toda tu vida. Basta con comenzar por algo pequeño.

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

Objetivo: Integrar los aprendizajes de los 21 días y comprender que vivir en contacto con nuestro mundo interior no significa dejarnos dominar por él.

Aprender a escuchar lo que sentimos, disfrutar de las experiencias, expresar nuestra creatividad, relacionarnos con autenticidad y adaptarnos a los cambios sin perder nuestra autonomía.

Cerrar el programa con una experiencia de integración que invite a continuar aplicando lo aprendido en la vida cotidiana.

Objetivo: integrar lo aprendido y reconocer cómo queremos vivirlo.

1. Enseñanza y reflexión — 3 minutos.

Recuerda que sentir, disfrutar y crear son aspectos naturales de la experiencia humana. No necesitas controlar todo lo que ocurre dentro de ti para vivir con conciencia.

2. Ejercicio práctico — 5 minutos.

Completa estas tres frases por escrito:

Quiero dar más espacio en mi vida a…
Quiero relacionarme con mis emociones de una manera más…
Una experiencia que deseo permitirme vivir es…

Elige una de tus respuestas y concreta una acción sencilla para llevarla a cabo durante los próximos días.

3. Meditación guiada — 2 minutos.

Cierra los ojos y adopta una postura cómoda.

Lleva suavemente la atención a la respiración.

Recuerda que tu experiencia interior está formada por sensaciones, pensamientos y emociones que pueden cambiar.

No necesitas retener lo agradable ni rechazar lo desagradable.

Permítete estar presente.

Reconoce que puedes vivir cada experiencia con apertura y, al mismo tiempo, elegir cómo responder.

Respira profundamente y termina con calma.`,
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

Objetivo: Integrar los aprendizajes de los 21 días y comprender que vivir en contacto con nuestro mundo interior no significa dejarnos dominar por él.

Aprender a escuchar lo que sentimos, disfrutar de las experiencias, expresar nuestra creatividad, relacionarnos con autenticidad y adaptarnos a los cambios sin perder nuestra autonomía.

Cerrar el programa con una experiencia de integración que invite a continuar aplicando lo aprendido en la vida cotidiana.

Objetivo: reconocer la evolución personal y definir cómo integrar los aprendizajes en la vida cotidiana.

1. Estudio y reflexión — 5 minutos.

Recuerda los principales ámbitos trabajados durante el programa:

Reconocer y comprender las emociones.
Identificar deseos y motivaciones.
Aprender a disfrutar conscientemente.
Explorar la creatividad y la espontaneidad.
Desarrollar flexibilidad ante los cambios.
Relacionarnos con autenticidad y respetar nuestros límites.
Cultivar gratitud y autocompasión.
Transformar los aprendizajes en pequeñas prácticas cotidianas.

No es necesario que hayas avanzado igual en todos ellos. Cada persona tiene su propio ritmo.

2. Investigación interior e integración escrita — 8 minutos.

Responde con sinceridad:

¿Qué aspecto de mi vida interior comprendo ahora mejor?
¿Qué actividad, relación o experiencia me conecta con la alegría, la creatividad o el disfrute?
¿En qué situaciones necesito adaptarme más y resistirme menos?
¿Qué quiero seguir cultivando sin convertirlo en una obligación?

Después, escribe tres compromisos realistas que quieras mantener en tu vida cotidiana.

3. Meditación guiada — 5 minutos.

Adopta una postura cómoda y cierra los ojos.

Observa tu respiración sin modificarla.

Permite que aparezcan sensaciones, pensamientos o emociones, sin necesidad de seguirlos.

Recuerda que tu experiencia cambia constantemente. Hay momentos de alegría, de calma, de incertidumbre y de dificultad.

No necesitas aferrarte a ninguno de ellos.

Imagina que puedes acompañar tu propia experiencia con apertura, como quien permite que el agua siga su curso.

Reconoce tu capacidad de sentir, elegir y actuar.

Permanece unos instantes en silencio.

Cuando estés preparado, vuelve suavemente a la respiración y abre los ojos.

4. Integración — 2 minutos.

Lee los tres compromisos que has escrito y elige cuál de ellos quieres comenzar a aplicar primero.`,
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

Objetivo: Integrar los aprendizajes de los 21 días y comprender que vivir en contacto con nuestro mundo interior no significa dejarnos dominar por él.

Aprender a escuchar lo que sentimos, disfrutar de las experiencias, expresar nuestra creatividad, relacionarnos con autenticidad y adaptarnos a los cambios sin perder nuestra autonomía.

Cerrar el programa con una experiencia de integración que invite a continuar aplicando lo aprendido en la vida cotidiana.

Objetivo: integrar el recorrido completo y transformar sus aprendizajes en una expresión personal, libre y consciente.

1. Estudio filosófico y conceptual — 5 minutos.

Reflexiona sobre las dos enseñanzas del día.

El taoísmo nos presenta el retorno y la suavidad como aspectos del movimiento del Tao. Desde nuestra interpretación pedagógica, podemos relacionar esta visión con la posibilidad de revisar el camino, cambiar de dirección y adaptarnos sin rigidez.

La psicología de las emociones positivas nos recuerda que la alegría, el interés y la curiosidad también pueden ampliar nuestras posibilidades de pensamiento y acción.

Integra ambas perspectivas:

No se trata de controlar la vida ni de perseguir constantemente experiencias agradables. Se trata de estar disponible para vivir, aprender, crear y transformarnos.

2. Autoindagación e integración escrita — 5–10 minutos.

Responde por escrito:

¿Qué he descubierto sobre mi manera de sentir y experimentar la vida durante estos 21 días?
¿Qué actividades despiertan mi creatividad y mi espontaneidad?
¿Qué experiencias agradables quiero permitir que tengan más espacio en mi vida?
¿Qué necesito dejar de controlar para vivir con mayor flexibilidad?
¿Cómo puedo expresar lo que soy sin depender constantemente de la aprobación externa?

Termina escribiendo una frase que represente cómo deseas relacionarte con tu mundo interior a partir de ahora.`,
        },
        {
          kind: EditorialBlockKind.challenge,
          sortOrder: 2,
          title: 'Reto final — Dar forma a lo que llevas dentro',
          body: `Este reto es una experiencia adicional de integración y no sustituye la práctica diaria.

Durante los próximos días, reserva entre 60 y 90 minutos para crear algo que nazca de ti.

Puede ser:

- Una pintura, un dibujo o una composición visual.
- Una canción, una pieza musical o una expresión corporal.
- Un texto, un poema o un relato.
- Una fotografía o una pequeña creación audiovisual.
- Una receta o una experiencia creativa de cualquier otro tipo.
- Cualquier otra forma de expresión personal que tenga sentido para ti.

Condiciones del reto:

- Elige libremente qué quieres crear.
- No busques la perfección ni un resultado profesional.
- No necesitas compartirlo con nadie.
- No lo hagas para recibir aprobación.
- Permítete experimentar, cambiar de idea y disfrutar del proceso.

Al terminar, dedica unos minutos a responder:

- ¿Cómo me he sentido durante el proceso?
- ¿He podido expresarme con libertad?
- ¿He sentido la necesidad de juzgar o controlar el resultado?
- ¿Qué he descubierto sobre mi creatividad?

El objetivo no es producir una obra de calidad, sino experimentar la capacidad de expresar y crear desde la libertad y la autenticidad.`,
        },
        {
          kind: EditorialBlockKind.meditation,
          sortOrder: 1,
          title: 'Meditación guiada — 15 minutos',
          body: `Busca un lugar tranquilo y adopta una postura cómoda.

Comienza llevando la atención a la respiración. No necesitas modificarla. Permite que el cuerpo se relaje progresivamente.

Observa las sensaciones que aparecen. Puede haber tranquilidad, inquietud, comodidad o incomodidad. No necesitas cambiar nada.

Deja que los pensamientos y las emociones estén presentes sin perseguirlos ni rechazarlos.

Recuerda que tu experiencia interior está en movimiento. Lo que hoy sientes no tiene por qué permanecer igual mañana.

Permite que aparezcan recuerdos de estos 21 días: momentos de comprensión, descubrimientos, dificultades, experiencias agradables o pequeñas transformaciones.

No intentes juzgar tu evolución. Reconoce el camino recorrido.

Ahora lleva la atención a tu capacidad de crear y expresar.

Pregúntate en silencio:

¿Qué deseo expresar en mi vida?

¿Qué quiero cultivar?

¿Qué puedo permitir que nazca en mí sin exigir un resultado?

Permanece unos minutos en silencio, dejando espacio a la curiosidad y a la apertura.

Para terminar, recuerda que no necesitas convertirte en otra persona. Puedes seguir descubriendo, aprendiendo y transformándote sin dejar de ser tú.

Respira profundamente.

Cuando estés preparado, abre los ojos.

Audio (15 min) — pendiente de entrega editorial.`,
        },
      ],
    },
  };
}
