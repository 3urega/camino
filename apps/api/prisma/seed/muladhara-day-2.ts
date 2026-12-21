/**
 * Muladhara (programa 1) — día 2 editorial seed.
 * Source: docs/00-product-definition/DOC-03.1.md §4.02 (MUL-D02).
 * Layout: bloques comunes solo en `principiante`; demás modalidades = práctica + meditación.
 */
import { Prisma } from '@prisma/client';

import {
  buildMuladharaSharedDayModalities,
  type MuladharaSharedDaySeed,
} from './muladhara-shared-day';

export const MULADHARA_DAY_2_TITLE = "Escuchar el cuerpo: volver a nuestras raíces";

export const MULADHARA_DAY_2_ORDINAL = 2;

const DAY: MuladharaSharedDaySeed = {
  ordinal: 2,
  title: MULADHARA_DAY_2_TITLE,
  etapa: "1 · Reconocer",
  tema: "Cuerpo y conciencia corporal.",
  objetivo: "aprender a escuchar el cuerpo, reconocer sus señales y desarrollar una relación consciente con él.",
  idea: null,
  intro: "Vivimos gran parte del tiempo en nuestra mente: pensando, recordando, anticipando y preocupándonos. Mientras tanto, muchas veces olvidamos nuestro cuerpo.\n\nEl cuerpo está siempre en el presente. Nos comunica constantemente cómo estamos a través de las sensaciones, la respiración, el cansancio y las tensiones. Aprender a escucharlo es aprender a estar presentes.\n\nEl primer chakra, Muladhara, representa nuestras raíces: el cuerpo, la tierra, la estabilidad y nuestra conexión con la existencia. Hoy comenzaremos a reconocer nuestro cuerpo como el lugar desde el que experimentamos la vida.",
  teachings: "1. Tradición del yoga — La conciencia corporal\n\nEn el yoga, el cuerpo constituye una vía fundamental para desarrollar la conciencia. A través de la observación corporal aprendemos a reconocer nuestras sensaciones sin rechazarlas ni reaccionar automáticamente ante ellas. La práctica comienza cuando dejamos de vivir únicamente desde la mente y aprendemos a estar presentes en nuestro cuerpo.\n\nReflexión: ¿Cuánto tiempo dedico realmente a escuchar mi cuerpo?\n\n2. Budismo — La contemplación del cuerpo\n\nEn las enseñanzas budistas encontramos la práctica de Kāyānupassanā, la contemplación del cuerpo, recogida en el Satipatthana Sutta. Consiste en observar el cuerpo, la respiración, las posturas y las sensaciones con atención consciente. No se trata de juzgar lo que sentimos ni de cambiarlo inmediatamente, sino de observarlo tal como aparece.\n\nReflexión: ¿Soy capaz de observar una sensación sin identificarme inmediatamente con ella?",
  affirmation: "YO SOY PRESENCIA EN MI CUERPO.\nEscucho, respeto y cuido mi cuerpo. Habito mi vida con conciencia.",
  journal: "Pregunta principal: ¿Estoy escuchando realmente mi cuerpo o solamente le presto atención cuando aparece alguna molestia? Incluir espacio para escribir una reflexión personal.",
  challenge: "Realizar tres pausas conscientes durante la jornada: por la mañana, observar cómo se encuentra el cuerpo al despertar; durante el día, detenerse y reconocer las sensaciones corporales; por la noche, observar cómo ha cambiado el cuerpo durante la jornada. Propósito: incorporar la conciencia corporal a la vida cotidiana.",
  closing: null,
  references: null,
  levels: {
    principiante: {
      practiceTitle: "Práctica — 5 minutos",
      practiceBody: "Principiante — 5 minutos. Objetivo: comenzar a reconocer el cuerpo y sus sensaciones. Sentarse cómodamente; sentir los pies en contacto con el suelo; llevar la atención a piernas, abdomen, pecho y hombros; reconocer las sensaciones presentes; realizar tres respiraciones tranquilas y conscientes. No incluye meditación formal.\n\nReflexión: ¿Qué sensación corporal he descubierto hoy que normalmente pasa desapercibida?",
      meditationTitle: undefined,
      meditationBody: undefined,
    },
    medio: {
      practiceTitle: "Práctica — 10 minutos",
      practiceBody: "Medio — 10 minutos. Objetivo: desarrollar una mayor escucha corporal. Distribución: introducción y enseñanza, 3 minutos; observación corporal, 5 minutos; meditación guiada, 2 minutos\n\nReflexión: ¿Qué me está comunicando mi cuerpo en este momento?",
      meditationTitle: "Meditación guiada — 2 minutos",
      meditationBody: "En la meditación, cerrar los ojos, atender a la respiración, sentir el contacto del cuerpo con el suelo o la silla y observar las sensaciones sin intentar cambiarlas.",
    },
    avanzado: {
      practiceTitle: "Práctica — 20 minutos",
      practiceBody: "Avanzado — 20 minutos. Objetivo: comprender la relación entre cuerpo, mente y emociones. Distribución: profundización filosófica, 5 minutos; recorrido consciente por el cuerpo, 10 minutos; meditación guiada, 5 minutos\n\nReflexión: ¿Qué relación encuentro entre mis emociones y las sensaciones de mi cuerpo?",
      meditationTitle: "Meditación guiada — 5 minutos",
      meditationBody: "La meditación invita a observar tensiones, relajación, comodidad e incomodidad, reconocer cómo las emociones pueden manifestarse físicamente y permitir que la experiencia esté presente sin juzgarla, rechazarla ni controlar cada sensación.",
    },
    experto: {
      practiceTitle: "Práctica — 25–30 minutos",
      practiceBody: "Experto — 25–30 minutos. Objetivo: profundizar en la observación consciente y en el conocimiento de uno mismo. Distribución: enseñanza filosófica ampliada, 5 minutos; contemplación corporal, 5–10 minutos; meditación profunda, 15–20 minutos",
      meditationTitle: "Meditación — 15–20 minutos",
      meditationBody: "La meditación propone observar la respiración, recorrer lentamente el cuerpo desde los pies hasta la cabeza, observar las sensaciones que aparecen y desaparecen, reconocer su transformación, no retener las agradables ni rechazar las desagradables y ampliar progresivamente la atención hasta incluir todo el cuerpo.",
    },
  },
};

export function buildMuladharaDay2ModalitiesCreate(): Prisma.EditorialDayModalityCreateWithoutDayInput[] {
  return buildMuladharaSharedDayModalities(DAY);
}
