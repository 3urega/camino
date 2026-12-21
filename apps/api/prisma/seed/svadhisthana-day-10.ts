/**
 * Svadhisthana (programa 2) — día 10 editorial seed.
 * Ficha técnica cliente · etapa Comprender y transformar · DOC-03.2.
 */
import {
  EditorialBlockKind,
  EditorialModalitySlug,
  Prisma,
} from '@prisma/client';

export const SVADHISTHANA_DAY_10_TITLE =
  'Aprender a disfrutar: vivir el placer con conciencia';

export const SVADHISTHANA_DAY_10_ORDINAL = 10;

type ModalityCreate = Prisma.EditorialDayModalityCreateWithoutDayInput;
type BlockCreate = Prisma.EditorialContentBlockCreateWithoutModalityInput;

const AFFIRMATION_YO_SOY = `YO SOY PRESENCIA Y APERTURA A LA VIDA.

Me permito disfrutar de las experiencias sencillas. Aprendo a estar presente y a apreciar lo que la vida me ofrece en cada momento. No necesito buscar constantemente nuevas satisfacciones ni aferrarme a las experiencias agradables. Puedo disfrutar con libertad, gratitud y conciencia.`;

function sharedBlocks(): BlockCreate[] {
  return [
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 0,
      title: 'Programa 2 · Svadhisthana',
      body: `Chakra sacro (segundo chakra), tradicionalmente asociado al elemento agua.

Día 10 de 21 · Etapa Comprender y transformar (días 8–14).`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 1,
      title: 'Etapa · Comprender y transformar',
      body: `Seguimos en la etapa Comprender y transformar (días 8–14). Hoy exploramos el placer y el disfrute consciente: aprender a estar presentes en lo agradable sin depender constantemente de nuevos estímulos.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 2,
      title: 'Tema central',
      body: 'El placer y el disfrute consciente: aprender a reconocer, apreciar y experimentar los momentos agradables de la vida sin depender constantemente de ellos.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 3,
      title: 'Objetivo del día',
      body: 'Desarrollar la capacidad de disfrutar de experiencias sencillas, prestar atención a lo agradable y comprender la diferencia entre disfrutar conscientemente y perseguir una satisfacción constante.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 4,
      title: 'Idea central',
      body: 'Disfrutar no significa necesitar cada vez más estímulos. A veces, aprender a estar presentes en una experiencia sencilla nos permite apreciarla plenamente.',
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 5,
      title: 'Enseñanza central',
      body: `El placer forma parte de la vida. Podemos experimentarlo a través de la comida, la naturaleza, el movimiento, la música, el descanso, la compañía o una actividad que nos gusta.

Sin embargo, no siempre disfrutamos de aquello que tenemos delante.

A veces estamos pensando en lo siguiente, buscando una experiencia más intensa o preocupados por cuándo terminará el momento agradable.

También podemos confundir disfrutar con acumular experiencias o satisfacer inmediatamente cada deseo.

El disfrute consciente consiste en prestar atención a una experiencia agradable mientras sucede, sin exigir que dure para siempre ni necesitar que sea extraordinaria.

Podemos aprender a disfrutar de algo tan sencillo como saborear una fruta, escuchar una canción, sentir el sol o compartir un momento con alguien.

Esto no significa que debamos sentir placer constantemente. También hay momentos neutros, difíciles o desagradables, y todos forman parte de la experiencia humana.

Aprender a disfrutar consiste en estar más presentes cuando aparece algo agradable, sin convertir el placer en una obligación.`,
    },
    {
      kind: EditorialBlockKind.teaching,
      sortOrder: 6,
      title: 'Enseñanzas filosóficas',
      body: `Primera enseñanza: Filosofía griega — Epicuro.

En la Carta a Meneceo (127–132), Epicuro reflexiona sobre el placer y la felicidad.

Su filosofía no propone perseguir indiscriminadamente cualquier placer. Distingue entre deseos y considera las consecuencias de nuestras elecciones, defendiendo una vida equilibrada y libre de perturbaciones innecesarias.

Esta enseñanza nos invita a comprender que disfrutar no consiste en buscar continuamente nuevas satisfacciones, sino en aprender a elegir con prudencia aquello que contribuye a una vida agradable y serena.`,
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
      body: `Las respuestas se guardan en tu diario personal (Programa 2, Día 10).

1. ¿Qué experiencia agradable he elegido disfrutar hoy?
2. ¿He conseguido estar presente mientras la vivía?
3. ¿Qué distracciones o pensamientos han apartado mi atención?
4. ¿Qué diferencia he observado entre disfrutar y buscar constantemente más estímulos?

Las preguntas son comunes a los cuatro niveles. La profundidad de las respuestas dependerá del nivel elegido.`,
    },
    {
      kind: EditorialBlockKind.challenge,
      sortOrder: 9,
      title: 'Reto de integración — Disfrutar una actividad cotidiana con atención',
      body: `Elige una actividad cotidiana que normalmente realizas de manera automática: comer, caminar, ducharte, escuchar música o compartir un momento con alguien.

Hoy, dedica unos minutos a vivirla con plena atención.

No intentes convertirla en una experiencia extraordinaria. Descubre qué ocurre cuando estás realmente presente.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 10,
      title: 'Integración y mensaje de cierre',
      body: `La vida no está formada únicamente por grandes acontecimientos.

También está llena de pequeños momentos que pueden pasar desapercibidos cuando vivimos distraídos o esperando constantemente algo más.

Aprender a disfrutar es aprender a estar presentes, apreciar lo que sucede y permitir que las experiencias agradables formen parte de nuestra vida sin convertirnos en dependientes de ellas.`,
    },
    {
      kind: EditorialBlockKind.other,
      sortOrder: 11,
      title: 'Referencias y fuentes',
      body: `- Epicuro: Carta a Meneceo, 127–132. Fuente filosófica sobre el placer, la elección de los deseos y la vida equilibrada.
- Fred B. Bryant y Joseph Veroff: Savoring: A New Model of Positive Experience (2007). Obra de psicología sobre la atención y apreciación de las experiencias positivas.

Nota: Las enseñanzas se presentan con finalidad educativa y de autoconocimiento. No constituyen una intervención psicológica.`,
    },
  ];
}

export function buildSvadhisthanaDay10ModalitiesCreate(): ModalityCreate[] {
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

Objetivo: Desarrollar la capacidad de disfrutar de experiencias sencillas, prestar atención a lo agradable y comprender la diferencia entre disfrutar conscientemente y perseguir una satisfacción constante.

Elige algo sencillo que te guste: una fruta, una bebida, una canción o un momento al aire libre.

Dedica unos minutos a disfrutarlo prestando atención.

Observa sus características, cómo te hace sentir y qué ocurre cuando dejas de hacer otras cosas al mismo tiempo.

No necesitas hacer nada especial. Simplemente disfruta de la experiencia.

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

Objetivo: Desarrollar la capacidad de disfrutar de experiencias sencillas, prestar atención a lo agradable y comprender la diferencia entre disfrutar conscientemente y perseguir una satisfacción constante.

Comprensión · 3 minutos

Lee la enseñanza central y reflexiona sobre la diferencia entre disfrutar una experiencia y buscar constantemente otra satisfacción.

Ejercicio · 5 minutos

Escoge una experiencia agradable y cotidiana.

Durante cinco minutos:

- Deja a un lado las distracciones.
- Observa los detalles de la experiencia.
- Presta atención a las sensaciones agradables.
- Reconoce qué hace que ese momento sea valioso.

Meditación · 2 minutos

Cierra los ojos y recuerda un momento sencillo que hayas disfrutado. Observa qué sensaciones aparecen al recordarlo y permite que estén presentes sin intentar retenerlas.`,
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

Objetivo: Desarrollar la capacidad de disfrutar de experiencias sencillas, prestar atención a lo agradable y comprender la diferencia entre disfrutar conscientemente y perseguir una satisfacción constante.

Enseñanza · 5 minutos

Profundiza en la relación entre placer, deseo y satisfacción. Reflexiona sobre cómo la anticipación, la distracción y la búsqueda constante de estímulos pueden influir en nuestra capacidad de disfrutar.

Ejercicio de experiencia consciente · 8 minutos

Escoge una actividad agradable que puedas realizar sin prisas.

Dedica ocho minutos a experimentarla con atención.

Después, reflexiona:

- ¿He podido estar presente?
- ¿Mi atención se ha ido constantemente hacia otras cosas?
- ¿He sentido la necesidad de terminar o buscar otra experiencia?
- ¿Qué ha cambiado cuando he prestado atención?

Meditación · 5 minutos

Permanece en silencio observando las sensaciones agradables, neutras o desagradables que aparezcan. No necesitas conservar ninguna experiencia. Permite que cambien naturalmente.

Integración escrita · 2 minutos

Anota qué has descubierto sobre tu manera de disfrutar.`,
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

Objetivo: Desarrollar la capacidad de disfrutar de experiencias sencillas, prestar atención a lo agradable y comprender la diferencia entre disfrutar conscientemente y perseguir una satisfacción constante.

Estudio y contemplación filosófica · 5 minutos

Estudia la reflexión de Epicuro sobre el placer y la propuesta psicológica de Bryant y Veroff sobre la apreciación consciente de las experiencias positivas.

Contempla esta pregunta: ¿Puedo disfrutar plenamente de una experiencia sin aferrarme a ella ni necesitar que se repita?

Autoindagación e integración escrita · 5–10 minutos

Investiga tu relación con el placer:

- ¿Qué experiencias me permiten disfrutar de manera sencilla?
- ¿Suelo estar presente o mi atención se adelanta constantemente a lo siguiente?
- ¿Confundo a veces el disfrute con la acumulación de estímulos?
- ¿Me permito disfrutar sin sentir culpa?
- ¿Puedo aceptar que las experiencias agradables son temporales?
- ¿Qué lugar ocupa el disfrute consciente en mi vida cotidiana?

Escribe tus descubrimientos sin convertir el disfrute en una nueva exigencia personal.`,
        },
        {
          kind: EditorialBlockKind.meditation,
          sortOrder: 1,
          title: 'Meditación guiada — 15 minutos',
          body: `Permanece en silencio. Observa las sensaciones que aparecen, sean agradables, desagradables o neutras. Reconoce cómo cambian sin intentar retenerlas ni rechazarlas. Descansa en la experiencia del momento presente.

Audio (15 min) — pendiente de entrega editorial.`,
        },
      ],
    },
  };
}
