/**
 * Muladhara (programa 1) — día 15 editorial seed.
 * Source: docs/00-product-definition/DOC-03.1.md §4.15 (MUL-D15).
 * Layout: bloques comunes solo en `principiante`; demás modalidades = práctica + meditación.
 */
import { Prisma } from '@prisma/client';

import {
  buildMuladharaSharedDayModalities,
  type MuladharaSharedDaySeed,
} from './muladhara-shared-day';

export const MULADHARA_DAY_15_TITLE = "Vivir en coherencia: alinear nuestros pensamientos, valores y acciones";

export const MULADHARA_DAY_15_ORDINAL = 15;

const DAY: MuladharaSharedDaySeed = {
  ordinal: 15,
  title: MULADHARA_DAY_15_TITLE,
  etapa: "3 · Integrar",
  tema: "Coherencia personal, autenticidad y alineación entre pensamiento, valores y comportamiento.",
  objetivo: "Aprender a reconocer las diferencias entre aquello que pensamos, aquello que consideramos importante y la manera en que actuamos. Desarrollar una mayor coherencia entre nuestros valores y nuestras decisiones cotidianas.",
  idea: "La estabilidad interior se fortalece cuando nuestra manera de vivir refleja aquello que verdaderamente consideramos importante.",
  intro: "Durante los días anteriores hemos explorado diferentes aspectos de nuestra estabilidad interior.\n\nHemos aprendido a escuchar nuestro cuerpo, reconocer nuestras necesidades, comprender nuestros miedos, desarrollar confianza, cuestionar nuestros condicionamientos y construir hábitos conscientes.\n\nTambién hemos trabajado la responsabilidad personal, la autonomía y nuestra capacidad para adaptarnos a los cambios.\n\nPero comprender estas enseñanzas no significa necesariamente que las hayamos integrado.\n\nPodemos saber que necesitamos cuidarnos y continuar descuidando nuestro cuerpo. Podemos valorar la tranquilidad y mantener hábitos que nos generan agotamiento. Podemos defender la sinceridad y, sin embargo, evitar expresar lo que realmente sentimos por miedo a la reacción de los demás.\n\nEn ocasiones existe una distancia entre lo que pensamos, lo que sentimos, lo que decimos y lo que hacemos.\n\nEsta distancia puede generar contradicciones internas y dificultar que encontremos una verdadera estabilidad.\n\nLa coherencia personal consiste en acercar progresivamente estas dimensiones de nuestra vida.\n\nNo significa ser perfectos, no equivocarnos nunca ni mantener siempre las mismas opiniones. Nuestros valores pueden evolucionar y nuestras decisiones pueden necesitar cambios cuando comprendemos mejor una situación.\n\nSer coherentes significa actuar con honestidad respecto a lo que consideramos importante, reconocer nuestras contradicciones y estar dispuestos a corregir nuestro rumbo.\n\nTambién significa dejar de vivir exclusivamente desde las expectativas externas y empezar a construir una vida que tenga sentido para nosotros.\n\nNo siempre podremos actuar exactamente como deseamos. Existen responsabilidades, circunstancias y limitaciones reales. La coherencia no consiste en ignorarlas, sino en buscar la mejor manera posible de mantener nuestros valores dentro de la realidad que vivimos.\n\nLa integración comienza cuando dejamos de acumular conocimientos y empezamos a convertirlos en decisiones, hábitos y comportamientos cotidianos.\n\nNo basta con comprender cómo queremos vivir. La transformación comienza cuando empezamos a vivir de acuerdo con aquello que hemos comprendido.",
  teachings: "Primera enseñanza · Filosofía griega: Sócrates y el examen de nuestra propia vida\n\nEn la tradición filosófica griega, Sócrates representa la importancia de examinar nuestra manera de vivir.\n\nEn la Apología de Sócrates, de Platón, aparece la reflexión sobre la necesidad de examinar la propia vida.\n\nLa filosofía socrática nos invita a no aceptar automáticamente nuestras opiniones, costumbres y creencias, sino a investigarlas mediante preguntas y razonamiento.\n\nAplicado a nuestra vida cotidiana, este enfoque nos ayuda a observar si nuestras acciones están realmente relacionadas con aquello que consideramos valioso.\n\nPodemos decir que la familia es importante, pero no dedicarle tiempo. Podemos afirmar que valoramos la salud, pero ignorar sistemáticamente nuestras necesidades. Podemos desear una vida sencilla y, sin embargo, mantener hábitos que nos alejan de ella.\n\nAplicación a nuestra vida:\n\nEn lugar de juzgarnos por estas contradicciones, podemos utilizarlas como oportunidades de autoconocimiento.\n\nPreguntarnos qué estamos haciendo, por qué lo hacemos y si nuestra conducta refleja realmente nuestros valores.\n\nLa reflexión honesta es el primer paso para transformar nuestra manera de vivir.\n\nSegunda enseñanza · Psicología y autoconocimiento: la disonancia cognitiva\n\nEl psicólogo Leon Festinger desarrolló la teoría de la disonancia cognitiva en su obra A Theory of Cognitive Dissonance (1957).\n\nEsta teoría estudia la tensión psicológica que puede aparecer cuando mantenemos ideas, creencias o actitudes incompatibles entre sí, o cuando nuestro comportamiento entra en conflicto con aquello que pensamos.\n\nPor ejemplo, una persona puede considerar muy importante descansar y, al mismo tiempo, mantener continuamente hábitos que le impiden hacerlo.\n\nEsa contradicción puede generar incomodidad y llevarnos a buscar explicaciones para justificar nuestra conducta.\n\nA veces cambiamos nuestras acciones. Otras veces modificamos nuestras creencias o encontramos argumentos para reducir esa tensión.\n\nTomar conciencia de este proceso puede ayudarnos a observar nuestras contradicciones con mayor honestidad.\n\nAplicación a nuestra vida:\n\nCuando descubrimos que nuestras acciones no coinciden con nuestros valores, no necesitamos castigarnos.\n\nPodemos preguntarnos qué está dificultando esa coherencia y cuál sería el primer cambio realista que podríamos realizar.\n\nLa transformación no requiere resolver todas nuestras contradicciones de golpe. Puede comenzar con una pequeña decisión consciente.",
  affirmation: "YO SOY COHERENCIA Y AUTENTICIDAD.\n\nReconozco mis valores y aprendo a vivir de acuerdo con ellos. Observo mis contradicciones sin juzgarme y asumo la responsabilidad de transformar aquello que puedo mejorar. Alineo mis pensamientos, mis decisiones y mis acciones. Camino con honestidad, conciencia y fidelidad a mi esencia.",
  journal: "Pregunta de reflexión:\n\n¿Existe alguna diferencia importante entre aquello que considero valioso y la manera en que estoy viviendo actualmente? ¿Qué pequeño cambio puedo realizar para acercar mis acciones a mis valores?\n\nLa aplicación debe permitir guardar la respuesta para poder revisarla posteriormente.",
  challenge: "Durante el día, elige un valor que consideres fundamental en tu vida: honestidad, respeto, tranquilidad, responsabilidad, cuidado, libertad o cualquier otro que tenga sentido para ti.\n\nRealiza este ejercicio:\n\n1. Identifica una situación cotidiana en la que ese valor tenga importancia.\n2. Observa cómo estás actuando actualmente en esa situación.\n3. Reconoce si existe alguna contradicción entre lo que valoras y lo que haces.\n4. Identifica qué está dificultando actuar de otra manera.\n5. Realiza una acción concreta que exprese ese valor en tu comportamiento.\n\nNo busques cambiar toda tu vida en un día. El objetivo es convertir un valor en una acción real.",
  closing: "Comprender nuestras necesidades, reconocer nuestros condicionamientos y desarrollar autonomía son pasos importantes.\n\nPero la transformación se hace visible cuando empezamos a incorporar esos aprendizajes en nuestra manera de vivir.\n\nLa coherencia no exige perfección. Habrá momentos en los que actuaremos de manera diferente a nuestros valores, cometeremos errores o descubriremos que algunas de nuestras creencias necesitan evolucionar.\n\nLo importante es desarrollar la capacidad de reconocerlo y corregir nuestro rumbo.\n\nCada pequeña decisión coherente fortalece la confianza en nosotros mismos.\n\nCuando nuestras acciones comienzan a reflejar aquello que consideramos importante, dejamos de vivir tan divididos entre lo que deseamos y lo que hacemos.\n\nLa estabilidad interior no se construye solamente mediante lo que sabemos, sino también mediante la manera en que elegimos vivir.\n\nLa coherencia nace cuando aquello que comprendemos empieza a convertirse en nuestra manera de actuar.",
  references: "1. Platón: Apología de Sócrates, especialmente 38a, donde se desarrolla la reflexión sobre el examen de la propia vida.\n2. Leon Festinger: A Theory of Cognitive Dissonance (1957). Obra fundamental sobre la disonancia cognitiva y las contradicciones entre cogniciones y comportamientos.\n\nLas aplicaciones prácticas presentadas son adaptaciones pedagógicas de estas fuentes, no citas textuales.",
  levels: {
    principiante: {
      practiceTitle: "Práctica — 5 minutos",
      practiceBody: "Duración total: 5 minutos\n\nObjetivo: Reconocer si nuestras acciones reflejan aquello que consideramos importante.\n\n- 1 minuto: leer y comprender la idea central.\n- 2 minutos: elegir un valor personal importante y observar si nuestras acciones cotidianas lo reflejan.\n- 1 minuto: identificar una pequeña acción que nos acerque a ese valor.\n- 1 minuto: repetir y reflexionar sobre la afirmación diaria.\n\nNo incluye meditación formal.",
      meditationTitle: undefined,
      meditationBody: undefined,
    },
    medio: {
      practiceTitle: "Práctica — 10 minutos",
      practiceBody: "Duración total: 10 minutos\n\nObjetivo: Reconocer las diferencias entre nuestros valores y nuestros comportamientos.\n\n- 3 minutos: profundizar en las dos enseñanzas del día.\n- 2 minutos: identificar un valor importante y una conducta que no esté alineada con él.\n- 1 minuto: reconocer qué está dificultando esa coherencia.\n- 2 minutos: meditación guiada sobre autenticidad y coherencia interior.\n- 2 minutos: reflexión personal y afirmación.",
      meditationTitle: "2 minutos: meditación guiada sobre autenticidad y coherencia interior.",
      meditationBody: "2 minutos: meditación guiada sobre autenticidad y coherencia interior.",
    },
    avanzado: {
      practiceTitle: "Práctica — 20 minutos",
      practiceBody: "Duración total: 20 minutos\n\nObjetivo: Investigar nuestras contradicciones y desarrollar una mayor coherencia personal.\n\n- 5 minutos: estudio y reflexión sobre las enseñanzas filosóficas.\n- 5 minutos: autoindagación sobre los valores que orientan nuestra vida y las situaciones en las que actuamos de manera diferente.\n- 5 minutos: ejercicio escrito para identificar una contradicción y definir una acción concreta para transformarla.\n- 5 minutos: meditación sobre la integración entre pensamiento, valores y acciones.",
      meditationTitle: "Meditación guiada — 5 minutos",
      meditationBody: "5 minutos: meditación sobre la integración entre pensamiento, valores y acciones.",
    },
    experto: {
      practiceTitle: "Práctica — 25–30 minutos",
      practiceBody: "Duración total: 25–30 minutos\n\nObjetivo: Profundizar en la autenticidad y en la integración consciente de nuestra manera de vivir.\n\n- 5 minutos: profundización filosófica.\n- 5–10 minutos: autoindagación escrita.\n- 15 minutos: meditación contemplativa sobre la coherencia interior y la observación de nuestras contradicciones sin juicio.\n\nPreguntas para la autoindagación:\n\n- ¿Qué valores considero verdaderamente importantes en mi vida?\n- ¿Mis decisiones cotidianas reflejan esos valores?\n- ¿En qué situaciones actúo de una manera diferente a la que considero correcta?\n- ¿Qué miedo, hábito o expectativa está dificultando mi coherencia?\n- ¿Qué cambio concreto puedo realizar para acercar mi manera de vivir a aquello que considero esencial?",
      meditationTitle: "Meditación contemplativa — 15 minutos",
      meditationBody: "15 minutos: meditación contemplativa sobre la coherencia interior y la observación de nuestras contradicciones sin juicio.",
    },
  },
};

export function buildMuladharaDay15ModalitiesCreate(): Prisma.EditorialDayModalityCreateWithoutDayInput[] {
  return buildMuladharaSharedDayModalities(DAY);
}
