/**
 * Muladhara (programa 1) — día 8 editorial seed.
 * Source: docs/00-product-definition/DOC-03.1.md §4.08 (MUL-D08).
 * Layout: bloques comunes solo en `principiante`; demás modalidades = práctica + meditación.
 */
import { Prisma } from '@prisma/client';

import {
  buildMuladharaSharedDayModalities,
  type MuladharaSharedDaySeed,
} from './muladhara-shared-day';

export const MULADHARA_DAY_8_TITLE = "Cuestionar nuestras creencias: descubrir qué nos limita";

export const MULADHARA_DAY_8_ORDINAL = 8;

const DAY: MuladharaSharedDaySeed = {
  ordinal: 8,
  title: MULADHARA_DAY_8_TITLE,
  etapa: "2 · Comprender y transformar",
  tema: "Creencias, condicionamientos y seguridad interior.",
  objetivo: "Identificar las creencias que influyen en nuestra manera de vivir, comprender cómo condicionan nuestras decisiones y empezar a cuestionar aquellas que limitan nuestro crecimiento.",
  idea: null,
  intro: "A lo largo de nuestra vida vamos construyendo una imagen de nosotros mismos, de los demás y del mundo.\n\nMuchas de nuestras ideas nacen de experiencias personales, de la educación recibida, del entorno familiar y de la sociedad.\n\nCon el tiempo, algunas de esas ideas se convierten en creencias que aceptamos como verdades sin cuestionarlas.\n\nPodemos llegar a pensar:\n\n- No soy suficientemente capaz.\n- No puedo confiar en nadie.\n- Necesito tenerlo todo controlado.\n- Si cometo un error, habré fracasado.\n- No estoy preparado para afrontar los cambios.\n- Para sentirme seguro necesito la aprobación de los demás.\n\nEstas creencias pueden influir en nuestras emociones, nuestras decisiones y nuestra manera de relacionarnos con la vida.\n\nHoy comenzaremos a distinguir entre lo que realmente sabemos y aquello que simplemente hemos aprendido a creer.\n\nDesde el simbolismo de Muladhara, trabajaremos sobre las ideas que condicionan nuestra sensación de seguridad y estabilidad.\n\nNo se trata de sustituir todas nuestras creencias por pensamientos positivos, sino de aprender a observarlas, cuestionarlas y descubrir cuáles siguen siendo útiles y cuáles necesitamos transformar.",
  teachings: "*Enseñanza 1 · Vedanta — La identificación con los pensamientos*\n\nEn algunas corrientes del Vedanta, especialmente en Advaita Vedanta, se investiga la diferencia entre nuestra identidad profunda y los contenidos cambiantes de la mente.\n\nPensamientos, recuerdos, emociones y creencias forman parte de nuestra experiencia, pero no necesariamente representan nuestra identidad esencial.\n\nA menudo nos identificamos con lo que pensamos:\n\n- «Soy inseguro».\n- «No tengo suficiente valor».\n- «No puedo hacerlo».\n\nCuando repetimos estas ideas, podemos terminar viviendo como si fueran verdades definitivas.\n\nLa autoindagación nos invita a observar esos pensamientos y preguntarnos:\n\n«¿Es esto realmente lo que soy o es una idea que he aprendido a repetir?»\n\nEsta enseñanza no significa negar nuestras dificultades, sino dejar de confundir automáticamente nuestros pensamientos con la totalidad de lo que somos.\n\nReflexión: ¿Qué ideas sobre mí mismo estoy aceptando como verdades sin haberlas cuestionado?\n\n*Enseñanza 2 · David Hume — La fuerza del hábito y las creencias*\n\nEl filósofo escocés David Hume investigó cómo construimos nuestras creencias sobre el mundo.\n\nEn su filosofía, el hábito o la costumbre desempeñan un papel fundamental en nuestra manera de interpretar la realidad.\n\nCuando vivimos repetidamente una experiencia, nuestra mente establece asociaciones y comienza a esperar que las cosas sucedan de una determinada manera.\n\nPor ejemplo, si hemos vivido varias experiencias de rechazo, podemos terminar esperando que los demás vuelvan a rechazarnos, incluso cuando la situación actual es diferente.\n\nUna experiencia pasada puede influir en nuestra interpretación del presente, pero no garantiza que el futuro vaya a repetirse exactamente igual.\n\nCuestionar nuestras creencias significa aprender a distinguir entre los hechos actuales y las expectativas construidas a partir de experiencias anteriores.\n\nReflexión: ¿Estoy interpretando mi presente desde lo que realmente está sucediendo o desde lo que aprendí a esperar en el pasado?",
  affirmation: "YO SOY LIBERTAD Y CONCIENCIA.\n\n«Cuestiono mis creencias, reconozco mis condicionamientos y me permito descubrir nuevas maneras de comprender la vida».",
  journal: "¿Qué creencia sobre mí mismo o sobre la vida está condicionando actualmente mis decisiones?\n\n¿De dónde procede y qué cambiaría si dejara de considerarla una verdad absoluta?",
  challenge: "Hoy vas a identificar una creencia limitante y ponerla a prueba.\n\n1. Escribe una frase que suelas repetirte y que te limite.\n2. Investiga de dónde puede proceder.\n3. Pregúntate qué hechos la respaldan y cuáles la contradicen.\n4. Formula una interpretación alternativa que sea realista.\n5. Realiza una pequeña acción coherente con esa nueva perspectiva.\n\nEjemplo:\n\n- Creencia: «No soy capaz de hacer cosas nuevas».\n- Nueva perspectiva: «Todavía no tengo experiencia en esto, pero puedo aprender paso a paso».\n\nEl objetivo no es engañarte con pensamientos positivos, sino desarrollar una visión más consciente y realista.",
  closing: null,
  references: null,
  levels: {
    principiante: {
      practiceTitle: "Práctica — 5 minutos",
      practiceBody: "Objetivo: reconocer una creencia limitante.\n\n1. Siéntate cómodamente y apoya los pies en el suelo.\n2. Piensa en una situación en la que habitualmente dudes de ti.\n3. Identifica qué pensamiento aparece.\n4. Pregúntate si es un hecho comprobado o una interpretación.\n5. Observa si existe otra manera de entender esa situación.\n\nNo incluye meditación formal.",
      meditationTitle: undefined,
      meditationBody: undefined,
    },
    medio: {
      practiceTitle: "Práctica — 10 minutos",
      practiceBody: "Distribución:\n\n- 3 minutos: lectura y reflexión de las enseñanzas.\n- 5 minutos: identificación y cuestionamiento de creencias.\n- 2 minutos: meditación guiada.\n\nDurante la introspección, pregúntate:\n\n- ¿Qué creo sobre mí mismo que me limita?\n- ¿De dónde puede proceder esa creencia?\n- ¿Qué pruebas tengo de que sea completamente cierta?\n- ¿Qué posibilidades aparecen cuando la cuestiono?",
      meditationTitle: "Meditación guiada · 2 minutos",
      meditationBody: "Meditación guiada · 2 minutos\n\nCierra los ojos y lleva la atención a la respiración.\n\nObserva los pensamientos que aparecen.\n\nNo necesitas rechazarlos ni seguirlos.\n\nReconoce que puedes observar una idea sin tener que aceptarla como una verdad absoluta.\n\nRepite interiormente:\n\n«Observo mis pensamientos y elijo vivir con conciencia».\n\nPermanece unos instantes en silencio.",
    },
    avanzado: {
      practiceTitle: "Práctica — 20 minutos",
      practiceBody: "Distribución:\n\n- 5 minutos: estudio y reflexión de las enseñanzas.\n- 10 minutos: investigación de las propias creencias.\n- 5 minutos: meditación.\n\nDurante la introspección:\n\n1. Identifica una creencia que limite tu seguridad.\n2. Recuerda cuándo comenzaste a pensar de esa manera.\n3. Observa qué experiencias pueden haberla reforzado.\n4. Diferencia los hechos de las interpretaciones.\n5. Busca una perspectiva alternativa, más realista y constructiva.",
      meditationTitle: "Meditación · 5 minutos",
      meditationBody: "Meditación · 5 minutos\n\nAdopta una postura estable y cómoda.\n\nSiente el cuerpo y observa la respiración.\n\nPermite que aparezcan pensamientos relacionados con tus inseguridades.\n\nEn lugar de luchar contra ellos, observa cómo surgen y cómo desaparecen.\n\nPregúntate:\n\n«¿Es una verdad o es una interpretación?»\n\n«¿Puedo observar este pensamiento sin identificarme con él?»\n\nPermanece en silencio, desarrollando una actitud de apertura y observación.",
    },
    experto: {
      practiceTitle: "Práctica — 25–30 minutos",
      practiceBody: "Distribución:\n\n- 5 minutos: contemplación profunda de las enseñanzas.\n- 5–10 minutos: autoindagación.\n- 15–20 minutos: meditación.\n\nAutoindagación\n\nInvestiga la relación entre tus creencias y tu identidad.\n\n- ¿Qué ideas sobre mí mismo he construido a lo largo de mi vida?\n- ¿Cuáles proceden de experiencias pasadas?\n- ¿Qué creencias mantengo por costumbre o por miedo?\n- ¿Qué parte de mi identidad depende de la opinión de los demás?\n- ¿Qué ocurre cuando observo un pensamiento sin considerarlo una verdad sobre mí?",
      meditationTitle: "Meditación · 15–20 minutos",
      meditationBody: "Meditación · 15–20 minutos\n\nAdopta una postura estable y permite que la respiración encuentre su ritmo natural.\n\nObserva los pensamientos que aparecen espontáneamente.\n\nReconoce cómo algunos pensamientos generan emociones y cómo determinadas emociones pueden reforzar antiguas creencias.\n\nNo intentes cambiar el contenido de la mente.\n\nContempla:\n\n«Un pensamiento aparece, pero no necesito convertirme en él».\n\n«Una creencia puede haber condicionado mi vida, pero puedo investigarla».\n\n«Puedo observar mi experiencia con libertad y discernimiento».\n\nPermanece en la observación consciente.\n\nDeja que las ideas aparezcan y desaparezcan sin perseguirlas.\n\nLa finalidad no es vaciar la mente, sino desarrollar la capacidad de observar sus contenidos sin quedar automáticamente condicionado por ellos.",
    },
  },
};

export function buildMuladharaDay8ModalitiesCreate(): Prisma.EditorialDayModalityCreateWithoutDayInput[] {
  return buildMuladharaSharedDayModalities(DAY);
}
