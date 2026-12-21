/**
 * Muladhara (programa 1) — día 6 editorial seed.
 * Source: docs/00-product-definition/DOC-03.1.md §4.06 (MUL-D06).
 * Layout: bloques comunes solo en `principiante`; demás modalidades = práctica + meditación.
 */
import { Prisma } from '@prisma/client';

import {
  buildMuladharaSharedDayModalities,
  type MuladharaSharedDaySeed,
} from './muladhara-shared-day';

export const MULADHARA_DAY_6_TITLE = "Encontrar nuestro centro: mantener la estabilidad ante las dificultades";

export const MULADHARA_DAY_6_ORDINAL = 6;

const DAY: MuladharaSharedDaySeed = {
  ordinal: 6,
  title: MULADHARA_DAY_6_TITLE,
  etapa: "1 · Reconocer",
  tema: "Estabilidad emocional y equilibrio interior.",
  objetivo: "Aprender a reconocer nuestras reacciones emocionales, desarrollar estabilidad ante las dificultades y comprender que mantener nuestro centro no significa dejar de sentir, sino aprender a relacionarnos conscientemente con nuestras emociones.",
  idea: null,
  intro: "La vida está en constante movimiento. Hay momentos de tranquilidad y momentos de incertidumbre, situaciones agradables y otras que nos ponen a prueba.\n\nA menudo buscamos estabilidad intentando controlar lo que sucede a nuestro alrededor. Sin embargo, las circunstancias no siempre dependen de nosotros.\n\nLa estabilidad interior comienza cuando aprendemos a observar nuestras emociones sin quedar completamente dominados por ellas.\n\nSentir miedo, enfado, tristeza o preocupación forma parte de la experiencia humana. El desafío consiste en no reaccionar automáticamente ante cada emoción.\n\nPodemos aprender a hacer una pausa, observar lo que sentimos y elegir cómo responder.\n\nDesde el simbolismo de Muladhara, fortalecer nuestras raíces significa desarrollar una base interior que nos permita atravesar los cambios sin perder completamente nuestro equilibrio.",
  teachings: "En la tradición budista, Upekkhā se traduce habitualmente como ecuanimidad.\n\nEs una cualidad mental que permite relacionarnos con las experiencias agradables y desagradables sin quedar atrapados por el apego o el rechazo.\n\nLa ecuanimidad no significa indiferencia, frialdad o ausencia de emociones.\n\nSignifica aprender a observar lo que sucede sin reaccionar impulsivamente y sin permitir que cada circunstancia determine completamente nuestro estado interior.\n\nPodemos sentir una emoción intensamente y, al mismo tiempo, conservar la capacidad de observarla.\n\nReflexión: ¿Mis emociones dirigen mis decisiones o soy capaz de observarlas antes de actuar?\n\nEn la filosofía de Aristóteles, la virtud se relaciona con encontrar una disposición equilibrada en nuestras acciones y emociones.\n\nEn su *Ética a Nicómaco*, explica que la virtud suele situarse entre dos extremos: el exceso y el defecto.\n\nPor ejemplo, ante una dificultad podemos reaccionar con una ira descontrolada o, en el extremo contrario, reprimir completamente lo que sentimos.\n\nEl equilibrio no consiste en permanecer siempre en el punto medio matemático, sino en aprender a responder de manera adecuada a cada situación.\n\nLa estabilidad se desarrolla mediante la práctica, la experiencia y la capacidad de elegir nuestras acciones con criterio.\n\nReflexión: ¿En qué situaciones suelo reaccionar de manera excesiva o, por el contrario, reprimo lo que realmente siento?",
  affirmation: "YO SOY ESTABILIDAD Y EQUILIBRIO INTERIOR.\n\n«Acepto las emociones que aparecen, observo mis reacciones y aprendo a responder a la vida con conciencia».",
  journal: "¿Qué situaciones suelen hacerme perder mi estabilidad emocional?\n\n¿Qué podría cambiar en mi manera de responder para afrontar esas situaciones con mayor conciencia?",
  challenge: "Durante el día, cuando aparezca una emoción intensa, practica hacer una pausa antes de reaccionar.\n\n1. Detente unos instantes.\n2. Reconoce qué estás sintiendo.\n3. Observa qué pensamiento acompaña esa emoción.\n4. Respira conscientemente.\n5. Elige cómo quieres responder.\n\nAl final del día, reflexiona sobre si has conseguido responder de una manera diferente.",
  closing: null,
  references: null,
  levels: {
    principiante: {
      practiceTitle: "Práctica — 5 minutos",
      practiceBody: "Objetivo: reconocer nuestro estado emocional.\n\n1. Siéntate cómodamente y apoya los pies en el suelo.\n2. Observa cómo te encuentras en este momento.\n3. Identifica qué emoción está más presente.\n4. Reconoce dónde la sientes en el cuerpo.\n5. Respira profundamente tres veces y permite que la emoción esté presente sin juzgarla.\n\nNo incluye meditación formal.",
      meditationTitle: undefined,
      meditationBody: undefined,
    },
    medio: {
      practiceTitle: "Práctica — 10 minutos",
      practiceBody: "- 3 minutos: lectura y reflexión de las enseñanzas.\n- 5 minutos: observación emocional.\n- 2 minutos: meditación guiada.\n\nDurante la observación, pregúntate:\n\n- ¿Qué emoción predomina hoy?\n- ¿Qué situaciones suelen alterarme?\n- ¿Cómo reacciono cuando algo no sucede como esperaba?",
      meditationTitle: "Meditación de 2 minutos",
      meditationBody: "Meditación de 2 minutos\n\nCierra los ojos y lleva la atención a la respiración.\n\nObserva las sensaciones que aparecen en tu cuerpo.\n\nReconoce cualquier emoción presente sin intentar cambiarla.\n\nRepite interiormente:\n\n«Puedo sentir sin perder mi centro».\n\nPermanece unos instantes en silencio.",
    },
    avanzado: {
      practiceTitle: "Práctica — 20 minutos",
      practiceBody: "- 5 minutos: estudio y reflexión de las enseñanzas.\n- 10 minutos: introspección emocional.\n- 5 minutos: meditación.\n\nDurante la introspección:\n\n- Recuerda una situación reciente que haya alterado tu tranquilidad.\n- Observa qué emoción apareció.\n- Reconoce qué pensamiento acompañó esa emoción.\n- Identifica cómo reaccionaste.\n- Pregúntate cómo podrías responder de una manera más consciente.",
      meditationTitle: "Meditación de 5 minutos",
      meditationBody: "Meditación de 5 minutos\n\nAdopta una postura estable y cómoda.\n\nSiente el contacto de tu cuerpo con el suelo.\n\nObserva la respiración sin modificarla.\n\nPermite que aparezcan pensamientos y emociones sin luchar contra ellos.\n\nImagina que eres como la tierra: sobre ella pueden pasar distintas condiciones, pero no necesita rechazar cada cambio.\n\nObserva cómo las emociones aparecen, permanecen y se transforman.\n\nRepite interiormente:\n\n«Acepto el movimiento de la vida y cultivo mi estabilidad interior».\n\nPermanece unos instantes en silencio.",
    },
    experto: {
      practiceTitle: "Práctica — 25–30 minutos",
      practiceBody: "- 5 minutos: contemplación profunda de las enseñanzas.\n- 5–10 minutos: autoindagación.\n- 15–20 minutos: meditación.\n\nAutoindagación\n\nInvestiga tu relación con las emociones y la estabilidad.\n\n- ¿Qué circunstancias tienen el poder de alterar mi paz?\n- ¿Me identifico completamente con lo que siento?\n- ¿Intento controlar las situaciones para sentirme seguro?\n- ¿Qué emociones me cuesta aceptar?\n- ¿Puedo permanecer consciente incluso cuando experimento incomodidad?",
      meditationTitle: "Meditación de 15–20 minutos",
      meditationBody: "Meditación de 15–20 minutos\n\nAdopta una postura estable y permite que el cuerpo se relaje.\n\nLleva la atención a la respiración y siente el contacto con la tierra.\n\nObserva el movimiento natural de las sensaciones, pensamientos y emociones.\n\nNo intentes detenerlos ni modificarlos.\n\nReconoce que toda experiencia cambia: las sensaciones aparecen y desaparecen, los pensamientos se transforman y las emociones no permanecen siempre iguales.\n\nInvestiga silenciosamente:\n\n«¿Puedo observar una emoción sin convertirme en ella?»\n\n«¿Puedo permanecer presente sin necesitar que todo sea diferente?»\n\nDescansa en la observación consciente.\n\nNo busques alcanzar un estado emocional perfecto. Permite que la práctica consista simplemente en estar presente ante lo que sucede.",
    },
  },
};

export function buildMuladharaDay6ModalitiesCreate(): Prisma.EditorialDayModalityCreateWithoutDayInput[] {
  return buildMuladharaSharedDayModalities(DAY);
}
