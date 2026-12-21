/**
 * Muladhara (programa 1) — día 13 editorial seed.
 * Source: docs/00-product-definition/DOC-03.1.md §4.13 (MUL-D13).
 * Layout: bloques comunes solo en `principiante`; demás modalidades = práctica + meditación.
 */
import { Prisma } from '@prisma/client';

import {
  buildMuladharaSharedDayModalities,
  type MuladharaSharedDaySeed,
} from './muladhara-shared-day';

export const MULADHARA_DAY_13_TITLE = "Responsabilidad y autonomía";

export const MULADHARA_DAY_13_ORDINAL = 13;

const DAY: MuladharaSharedDaySeed = {
  ordinal: 13,
  title: MULADHARA_DAY_13_TITLE,
  etapa: "2 · Comprender y transformar",
  tema: "Responsabilidad personal, autonomía y capacidad de tomar decisiones conscientes.",
  objetivo: "Comprender cómo nuestros miedos, condicionamientos y necesidad de aprobación pueden influir en nuestras decisiones. Desarrollar la capacidad de elegir desde nuestro propio criterio y asumir nuestra responsabilidad sin culpabilizarnos por aquello que no depende de nosotros.",
  idea: "No siempre podemos elegir las circunstancias que vivimos, pero podemos aprender a reconocer nuestra capacidad de decisión y actuar conscientemente sobre aquello que sí depende de nosotros.",
  intro: "A lo largo de nuestra vida tomamos decisiones constantemente. Algunas parecen pequeñas y cotidianas; otras pueden influir profundamente en nuestro camino.\n\nSin embargo, no siempre somos conscientes de qué influye en nuestras elecciones.\n\nEn ocasiones actuamos condicionados por el miedo a equivocarnos, por la necesidad de agradar a los demás, por las expectativas familiares o sociales, o simplemente por la costumbre de hacer lo que siempre hemos hecho.\n\nA veces sabemos lo que queremos, pero esperamos que alguien nos dé permiso, nos confirme que estamos tomando la decisión correcta o asuma por nosotros una responsabilidad que nos corresponde.\n\nDesarrollar autonomía significa empezar a reconocer estos condicionamientos y recuperar nuestra capacidad de decidir.\n\nPero autonomía no significa independencia absoluta. No significa no necesitar a nadie, rechazar los consejos o tener que resolverlo todo por nuestra cuenta.\n\nPodemos escuchar, pedir ayuda, aprender de otras personas y reconocer nuestros errores sin renunciar a nuestro propio criterio.\n\nTambién necesitamos comprender qué significa asumir nuestra responsabilidad personal.\n\nNo somos responsables de todas las circunstancias que aparecen en nuestra vida. No elegimos todas las dificultades, las injusticias ni las acciones de otras personas.\n\nSin embargo, podemos aprender a distinguir entre aquello que no depende de nosotros y aquello sobre lo que sí podemos actuar.\n\nCuando dejamos de atribuir toda nuestra vida a factores externos y empezamos a reconocer nuestra capacidad de respuesta, desarrollamos una forma más madura de libertad.\n\nLa autonomía no consiste en hacer siempre lo que queremos, sino en aprender a elegir de manera consciente, teniendo en cuenta nuestros valores, nuestras circunstancias y las consecuencias de nuestras decisiones.\n\nLa responsabilidad personal comienza cuando dejamos de vivir únicamente desde los condicionamientos y empezamos a participar conscientemente en nuestras propias decisiones.",
  teachings: "Primera enseñanza · Estoicismo: Epicteto y aquello que depende de nosotros\n\nEn el estoicismo, Epicteto establece una distinción fundamental entre aquello que depende de nosotros y aquello que no depende de nosotros.\n\nEn el primer apartado del Enquiridión, señala que nuestros juicios, deseos, aversiones y decisiones pertenecen al ámbito de lo que depende de nosotros, mientras que muchos acontecimientos externos quedan fuera de nuestro control.\n\nEsta distinción nos invita a observar dónde podemos ejercer nuestra capacidad de elección.\n\nNo podemos decidir cómo actuarán otras personas, evitar todos los acontecimientos inesperados ni garantizar que las circunstancias se desarrollen como deseamos.\n\nPero podemos trabajar sobre nuestros juicios, nuestras decisiones y nuestra manera de responder.\n\nAplicación a nuestra vida:\n\nPodemos dedicar mucha energía a intentar cambiar las decisiones de otras personas, controlar las circunstancias o conseguir que todo suceda como esperamos.\n\nSin embargo, existe otra posibilidad: dirigir nuestra atención hacia nuestras propias decisiones y acciones.\n\nCuando reconocemos qué depende de nosotros, dejamos de invertir tanta energía en intentar controlar aquello que no podemos dirigir.\n\nLa responsabilidad personal comienza por ocuparnos conscientemente de nuestra parte.\n\nSegunda enseñanza · Psicología y autoconocimiento: la autonomía y la motivación personal\n\nLa teoría de la autodeterminación, desarrollada por Edward L. Deci y Richard M. Ryan, estudia las condiciones que favorecen la motivación y el desarrollo psicológico.\n\nEntre las necesidades psicológicas básicas que identifica se encuentra la autonomía.\n\nEn esta teoría, autonomía no significa aislamiento ni independencia absoluta. Se refiere a experimentar que nuestras acciones son voluntarias y que actuamos con cierto grado de elección y coherencia personal.\n\nPodemos realizar una actividad porque alguien nos obliga, porque tenemos miedo a decepcionar o porque sentimos que realmente tiene sentido para nosotros.\n\nAunque externamente hagamos lo mismo, nuestra relación interior con esa acción puede ser muy diferente.\n\nAplicación a nuestra vida:\n\nPodemos preguntarnos si estamos viviendo de acuerdo con nuestros propios valores o si organizamos nuestra vida principalmente para satisfacer las expectativas de los demás.\n\nDesarrollar autonomía implica conocernos, reconocer nuestros condicionamientos y aprender a tomar decisiones que podamos asumir conscientemente.",
  affirmation: "YO SOY RESPONSABILIDAD Y AUTONOMÍA.\n\nReconozco mi capacidad para elegir y actuar conscientemente. Asumo la responsabilidad de mis decisiones sin culpabilizarme por aquello que no puedo controlar. Escucho a los demás sin renunciar a mi propio criterio. Camino con independencia, madurez y confianza interior.",
  journal: "Pregunta de reflexión:\n\n¿En qué aspectos de mi vida estoy dejando que otras personas, mis miedos o mis condicionamientos decidan por mí, y qué puedo empezar a hacer para recuperar mi autonomía?\n\nLa aplicación debe permitir guardar la respuesta para poder revisarla posteriormente.",
  challenge: "Durante el día, identifica una decisión que estés posponiendo o que habitualmente tomes buscando principalmente la aprobación de otras personas.\n\nRealiza este ejercicio:\n\n1. Reconoce qué decisión necesitas tomar.\n2. Observa qué miedo, expectativa o condicionamiento está influyendo.\n3. Distingue qué aspectos dependen de ti y cuáles no.\n4. Valora las posibles consecuencias de tu decisión.\n5. Da un pequeño paso consciente hacia aquello que consideres adecuado.\n\nEl objetivo no es actuar impulsivamente ni rechazar los consejos de los demás, sino aprender a decidir desde el propio discernimiento.",
  closing: "La autonomía no aparece de un día para otro. Se desarrolla mediante pequeñas decisiones y la disposición a asumir nuestra responsabilidad.\n\nNo podemos controlar todas las circunstancias ni dirigir la conducta de los demás. Tampoco necesitamos hacerlo todo solos.\n\nPodemos escuchar, aprender, pedir ayuda y colaborar sin renunciar a nuestra capacidad de decidir.\n\nCada vez que dejamos de actuar únicamente por miedo o por necesidad de aprobación y comenzamos a elegir desde nuestros propios valores, fortalecemos nuestra autonomía.\n\nLa responsabilidad personal no consiste en culpabilizarnos por todo lo que sucede, sino en reconocer nuestra capacidad de actuar allí donde sí podemos hacerlo.\n\nSer responsables de nuestra vida no significa controlar todo lo que sucede, sino aprender a participar conscientemente en aquello que podemos transformar.",
  references: "1. Epicteto: Enquiridión, apartado 1. Distinción entre aquello que depende de nosotros y aquello que no.\n2. Edward L. Deci y Richard M. Ryan: «The “What” and “Why” of Goal Pursuits: Human Needs and the Self-Determination of Behavior» (2000), Psychological Inquiry, 11(4), 227–268.\n\nLas aplicaciones prácticas presentadas son adaptaciones pedagógicas de estas fuentes, no citas textuales.",
  levels: {
    principiante: {
      practiceTitle: "Práctica — 5 minutos",
      practiceBody: "Duración total: 5 minutos\n\nObjetivo: Reconocer nuestra capacidad de decisión.\n\n- 1 minuto: leer y comprender la idea central.\n- 2 minutos: pensar en una decisión cotidiana que estamos dejando en manos de otras personas.\n- 1 minuto: identificar qué parte de esa decisión depende de nosotros.\n- 1 minuto: repetir y reflexionar sobre la afirmación diaria.\n\nNo incluye meditación formal.",
      meditationTitle: undefined,
      meditationBody: undefined,
    },
    medio: {
      practiceTitle: "Práctica — 10 minutos",
      practiceBody: "Duración total: 10 minutos\n\nObjetivo: Reconocer cuándo actuamos desde nuestro propio criterio y cuándo buscamos la aprobación externa.\n\n- 3 minutos: profundizar en las dos enseñanzas del día.\n- 2 minutos: identificar una decisión que estamos evitando.\n- 1 minuto: reconocer qué miedo o expectativa está influyendo.\n- 2 minutos: meditación guiada sobre autonomía y responsabilidad.\n- 2 minutos: reflexión personal y afirmación.",
      meditationTitle: "2 minutos: meditación guiada sobre autonomía y responsabilidad.",
      meditationBody: "2 minutos: meditación guiada sobre autonomía y responsabilidad.",
    },
    avanzado: {
      practiceTitle: "Práctica — 20 minutos",
      practiceBody: "Duración total: 20 minutos\n\nObjetivo: Investigar los condicionamientos que influyen en nuestras decisiones.\n\n- 5 minutos: estudio y reflexión sobre las enseñanzas filosóficas.\n- 5 minutos: autoindagación sobre la necesidad de aprobación, el miedo a equivocarnos y la dependencia del criterio ajeno.\n- 5 minutos: escribir una decisión personal y distinguir qué depende de nosotros y qué no.\n- 5 minutos: meditación sobre libertad interior y responsabilidad.",
      meditationTitle: "5 minutos: meditación sobre libertad interior y responsabilidad.",
      meditationBody: "5 minutos: meditación sobre libertad interior y responsabilidad.",
    },
    experto: {
      practiceTitle: "Práctica — 25–30 minutos",
      practiceBody: "Duración total: 25–30 minutos\n\nObjetivo: Profundizar en la relación entre autonomía, libertad interior y responsabilidad personal.\n\n- 5 minutos: profundización filosófica.\n- 5–10 minutos: autoindagación escrita.\n- 15 minutos: meditación contemplativa sobre la capacidad de elegir conscientemente.\n\nPreguntas para la autoindagación:\n\n- ¿Hasta qué punto mis decisiones están condicionadas por las expectativas de otras personas?\n- ¿Qué decisiones estoy evitando por miedo a equivocarme?\n- ¿En qué aspectos de mi vida estoy esperando que otros asuman una responsabilidad que me corresponde?\n- ¿Confundo autonomía con tener que hacerlo todo solo?\n- ¿Estoy dispuesto a asumir las consecuencias de mis decisiones?",
      meditationTitle: "Meditación contemplativa — 15 minutos",
      meditationBody: "15 minutos: meditación contemplativa sobre la capacidad de elegir conscientemente.",
    },
  },
};

export function buildMuladharaDay13ModalitiesCreate(): Prisma.EditorialDayModalityCreateWithoutDayInput[] {
  return buildMuladharaSharedDayModalities(DAY);
}
