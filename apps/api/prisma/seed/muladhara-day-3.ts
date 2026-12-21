/**
 * Muladhara (programa 1) — día 3 editorial seed.
 * Source: docs/00-product-definition/DOC-03.1.md §4.03 (MUL-D03).
 * Layout: bloques comunes solo en `principiante`; demás modalidades = práctica + meditación.
 */
import { Prisma } from '@prisma/client';

import {
  buildMuladharaSharedDayModalities,
  type MuladharaSharedDaySeed,
} from './muladhara-shared-day';

export const MULADHARA_DAY_3_TITLE = "Reconocer nuestras necesidades: aprender a cuidarnos";

export const MULADHARA_DAY_3_ORDINAL = 3;

const DAY: MuladharaSharedDaySeed = {
  ordinal: 3,
  title: MULADHARA_DAY_3_TITLE,
  etapa: "1 · Reconocer",
  tema: "Necesidades básicas y autocuidado consciente.",
  objetivo: "aprender a identificar nuestras necesidades físicas, emocionales y personales, respetar nuestros límites y desarrollar una actitud de cuidado hacia nosotros mismos.",
  idea: null,
  intro: "A menudo estamos pendientes de las necesidades de los demás, de nuestras obligaciones y de todo aquello que debemos hacer. Pero ¿cuántas veces nos detenemos a preguntarnos qué necesitamos realmente?\n\nCuidarnos no es un acto de egoísmo. Es reconocer que también somos responsables de nuestro bienestar. Tenemos necesidades físicas, como descansar, alimentarnos y movernos; necesidades emocionales, como sentirnos escuchados y queridos; y necesidades personales, como disponer de tiempo, tranquilidad y espacio para nosotros mismos.\n\nEl primer chakra, Muladhara, representa nuestras raíces y nuestra relación con la seguridad, la estabilidad y las necesidades fundamentales de la vida. Hoy vamos a comenzar por algo sencillo: aprender a escucharnos y atendernos.",
  teachings: "1. Tradición del yoga — Ahimsa: no violencia hacia uno mismo\n\nAhimsa es uno de los principios fundamentales del yoga y significa no violencia. Habitualmente pensamos en no hacer daño a los demás, pero también podemos ejercer violencia contra nosotros mismos cuando ignoramos nuestro cansancio, exigimos demasiado a nuestro cuerpo, no respetamos nuestros límites o mantenemos hábitos que perjudican nuestro bienestar. Practicar Ahimsa también significa aprender a tratarnos con respeto, comprensión y amabilidad.\n\nReflexión: ¿En qué aspectos de mi vida no estoy siendo respetuoso conmigo mismo?\n\n2. Aristóteles — La virtud y el equilibrio\n\nAristóteles explica en su filosofía que la virtud se encuentra en un equilibrio que evita tanto el exceso como el defecto. Este principio se conoce como el término medio. Aplicado a nuestra vida cotidiana, nuestras necesidades requieren atención y equilibrio: descansar es necesario, pero también lo es mantenernos activos; cuidar a los demás es valioso, pero no debemos olvidarnos de nosotros mismos. La prudencia consiste en aprender a reconocer qué necesitamos y actuar adecuadamente en cada situación.\n\nReflexión: ¿Estoy viviendo en equilibrio o estoy descuidando alguna de mis necesidades?",
  affirmation: "YO SOY MERECEDOR DE CUIDADO Y RESPETO.\nReconozco mis necesidades, respeto mis límites y atiendo mi bienestar con conciencia.",
  journal: "Pregunta principal: ¿Qué necesidades estoy descuidando actualmente y qué pequeño cambio puedo introducir para empezar a atenderlas? Incluir espacio para escribir y guardar la reflexión personal del usuario.",
  challenge: "Elegir una necesidad que habitualmente descuidamos y atenderla conscientemente. Puede ser descansar, caminar, alimentarnos mejor, expresar una emoción, establecer un límite o dedicar unos minutos a estar tranquilos.\n\nReflexión final: ¿He cumplido mi compromiso conmigo mismo?",
  closing: null,
  references: null,
  levels: {
    principiante: {
      practiceTitle: "Práctica — 5 minutos",
      practiceBody: "Principiante — 5 minutos. Objetivo: identificar nuestras necesidades básicas. Detenerse un momento y observar cómo nos encontramos; preguntarse si tenemos hambre, sed, cansancio o tensión; reconocer qué necesitamos en ese momento; identificar una pequeña acción que podamos realizar para cuidarnos. Sin meditación formal.\n\nReflexión: ¿Qué necesito hoy y qué puedo hacer para atenderlo?",
      meditationTitle: undefined,
      meditationBody: undefined,
    },
    medio: {
      practiceTitle: "Práctica — 10 minutos",
      practiceBody: "Medio — 10 minutos. Objetivo: aprender a reconocer nuestras necesidades y respetarlas. Distribución: enseñanza y reflexión, 3 minutos; ejercicio de autoconocimiento, 5 minutos; meditación guiada, 2 minutos",
      meditationTitle: "Meditación guiada — 2 minutos",
      meditationBody: "En la meditación, cerrar los ojos, atender a la respiración y preguntarse «¿Qué necesito realmente en este momento?». No buscar una respuesta inmediata; escuchar el cuerpo, observar las emociones y permitir que aparezca aquello que necesita atención. Respirar tranquilamente y reconocer la importancia de cuidarse.",
    },
    avanzado: {
      practiceTitle: "Práctica — 20 minutos",
      practiceBody: "Avanzado — 20 minutos. Objetivo: profundizar en el conocimiento de nuestras necesidades y nuestros límites. Distribución: enseñanza filosófica, 5 minutos; introspección, 10 minutos; meditación guiada, 5 minutos. La introspección aborda tres ámbitos: necesidades físicas (descanso, alimentación y cuidado del cuerpo); emocionales (escuchar las emociones y respetar lo que sentimos); y personales (tiempo propio y actividades que aportan bienestar)",
      meditationTitle: "Meditación guiada — 5 minutos",
      meditationBody: "La meditación propone observar la respiración, atender al interior y reconocer necesidades ignoradas sin juzgarse. Recuerda que cuidarse no significa satisfacer todos los deseos, sino reconocer lo que contribuye al bienestar.",
    },
    experto: {
      practiceTitle: "Práctica — 25–30 minutos",
      practiceBody: "Experto — 25–30 minutos. Objetivo: investigar profundamente la relación entre necesidades, deseos, apego y libertad interior. Distribución: enseñanza filosófica ampliada, 5 minutos; autoindagación, 5 minutos; meditación profunda, 15–20 minutos. Preguntas de autoindagación: ¿Qué necesidades son realmente esenciales para mi vida? ¿Cuáles son necesidades auténticas y cuáles son deseos condicionados? ¿Cuántas veces busco fuera aquello que necesito cultivar interiormente? ¿Sé respetar mis límites sin sentir culpa",
      meditationTitle: "Meditación — 15–20 minutos",
      meditationBody: "La meditación invita a observar respiración, cuerpo, necesidades, deseos, expectativas y sensaciones; investigar la diferencia entre necesitar algo para cuidar la vida y aferrarse a algo para sentirse completo; y permanecer en presencia, comprensión y aceptación, sin rechazar las necesidades ni convertir cada deseo en obligación.",
    },
  },
};

export function buildMuladharaDay3ModalitiesCreate(): Prisma.EditorialDayModalityCreateWithoutDayInput[] {
  return buildMuladharaSharedDayModalities(DAY);
}
