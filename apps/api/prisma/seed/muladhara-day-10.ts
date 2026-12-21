/**
 * Muladhara (programa 1) — día 10 editorial seed.
 * Source: docs/00-product-definition/DOC-03.1.md §4.10 (MUL-D10).
 * Layout: bloques comunes solo en `principiante`; demás modalidades = práctica + meditación.
 */
import { Prisma } from '@prisma/client';

import {
  buildMuladharaSharedDayModalities,
  type MuladharaSharedDaySeed,
} from './muladhara-shared-day';

export const MULADHARA_DAY_10_TITLE = "Liberarse del pasado: dejar de vivir condicionados";

export const MULADHARA_DAY_10_ORDINAL = 10;

const DAY: MuladharaSharedDaySeed = {
  ordinal: 10,
  title: MULADHARA_DAY_10_TITLE,
  etapa: "2 · Comprender y transformar",
  tema: "Memoria, condicionamientos y libertad interior.",
  objetivo: "Reconocer cómo las experiencias pasadas pueden condicionar nuestra manera de interpretar el presente y desarrollar la capacidad de vivir las nuevas experiencias sin quedar atrapados en antiguas heridas, miedos o expectativas.",
  idea: null,
  intro: "Todos llevamos una historia personal.\n\nExperiencias agradables, momentos difíciles, decepciones, aprendizajes y recuerdos que han contribuido a construir nuestra manera de entender la vida.\n\nEl pasado forma parte de nosotros, pero no tiene por qué determinar completamente nuestro presente.\n\nA veces, sin darnos cuenta, interpretamos las situaciones actuales a través de experiencias anteriores.\n\nSi alguien nos decepcionó, podemos desconfiar de otras personas.\n\nSi fracasamos en algo, podemos empezar a creer que no somos capaces.\n\nSi vivimos una experiencia dolorosa, podemos desarrollar miedo a que vuelva a suceder.\n\nDe esta manera, dejamos de responder únicamente a lo que está ocurriendo y comenzamos a reaccionar desde nuestra memoria.\n\nHoy vamos a investigar esa relación con el pasado.\n\nNo se trata de olvidar lo vivido, negar el dolor o rechazar nuestra historia. Se trata de comprenderla, aprender de ella y evitar que siga condicionando automáticamente nuestra manera de vivir.\n\nDesde el simbolismo de Muladhara, este trabajo nos ayuda a construir una seguridad interior que no dependa de repetir las experiencias conocidas.",
  teachings: "Jiddu Krishnamurti investigó profundamente cómo el pensamiento, la memoria y el condicionamiento influyen en nuestra percepción de la realidad.\n\nSegún su planteamiento, muchas veces no observamos una situación tal como es, sino a través de los recuerdos, experiencias y conocimientos que acumulamos.\n\nPor ejemplo, cuando conocemos a alguien, podemos compararlo inconscientemente con personas de nuestro pasado.\n\nCuando afrontamos una situación nueva, podemos anticipar que sucederá lo mismo que en experiencias anteriores.\n\nLa memoria es necesaria para nuestra vida cotidiana, pero cuando domina completamente nuestra percepción puede impedirnos descubrir lo nuevo.\n\nKrishnamurti nos invita a observar nuestros pensamientos y condicionamientos sin juzgarlos, investigando cómo influyen en nuestra manera de relacionarnos con el presente.\n\nReflexión: ¿Estoy viendo lo que sucede realmente o estoy interpretándolo a través de experiencias anteriores?\n\nFriedrich Nietzsche reflexionó sobre la capacidad humana de superar las dificultades y transformar la propia existencia.\n\nUno de los conceptos centrales de su pensamiento es la autosuperación: no permanecer definidos por lo que hemos sido, sino desarrollar la capacidad de transformarnos.\n\nEn su filosofía también aparece la idea del *amor fati*, que suele traducirse como amor al destino.\n\nNo significa considerar buenas todas las experiencias dolorosas ni justificar las injusticias sufridas.\n\nEs una invitación filosófica a dejar de vivir en una lucha permanente contra lo que ya ha sucedido y a desarrollar una actitud de afirmación de la propia existencia.\n\nNo podemos cambiar nuestra historia, pero podemos transformar nuestra relación con ella y decidir qué hacemos a partir de ahora.\n\nReflexión: ¿Estoy utilizando mi pasado como fuente de aprendizaje o como una razón para limitar mi presente?",
  affirmation: "YO SOY LIBERTAD PARA RENOVARME.\n\n«Honro mi historia, aprendo de mis experiencias y permito que cada día sea una nueva oportunidad para crecer».",
  journal: "¿Qué experiencia de mi pasado sigue influyendo actualmente en mi manera de pensar, sentir o actuar?\n\n¿Qué podría cambiar si dejara de interpretar mi presente desde aquella experiencia?",
  challenge: "Hoy identifica una reacción habitual que pueda estar relacionada con una experiencia pasada.\n\nCuando aparezca:\n\n1. Detente unos instantes.\n2. Reconoce qué recuerdo o creencia puede estar influyendo.\n3. Observa qué está sucediendo realmente en el presente.\n4. Pregúntate si estás reaccionando a la situación actual o a una experiencia anterior.\n5. Elige una respuesta consciente y adecuada a lo que sucede ahora.\n\nNo necesitas forzarte a olvidar ni enfrentarte a recuerdos dolorosos. El objetivo es empezar a reconocer tus condicionamientos.",
  closing: null,
  references: null,
  levels: {
    principiante: {
      practiceTitle: "Práctica — 5 minutos",
      practiceBody: "Objetivo: reconocer cómo influye el pasado en el presente.\n\n1. Siéntate cómodamente y apoya los pies en el suelo.\n2. Piensa en una situación actual que te genere inseguridad.\n3. Pregúntate si te recuerda a alguna experiencia anterior.\n4. Reconoce qué pensamiento o emoción aparece.\n5. Observa si la situación actual es realmente igual a la anterior.\n\nNo incluye meditación formal.",
      meditationTitle: undefined,
      meditationBody: undefined,
    },
    medio: {
      practiceTitle: "Práctica — 10 minutos",
      practiceBody: "- 3 minutos: lectura y reflexión de las enseñanzas.\n- 5 minutos: introspección sobre los condicionamientos del pasado.\n- 2 minutos: meditación guiada.\n\nDurante la introspección, pregúntate:\n\n- ¿Qué experiencias pasadas siguen influyendo en mí?\n- ¿Qué situaciones actuales me recuerdan a ellas?\n- ¿Estoy reaccionando ante el presente o ante un recuerdo?\n- ¿Qué puedo aprender de mi historia sin permanecer atrapado en ella?",
      meditationTitle: "Meditación de 2 minutos",
      meditationBody: "Meditación de 2 minutos\n\nCierra los ojos y lleva la atención a la respiración.\n\nObserva si aparece algún recuerdo o pensamiento relacionado con el pasado.\n\nNo intentes rechazarlo ni desarrollarlo.\n\nReconoce que el recuerdo está apareciendo ahora, pero que el acontecimiento pertenece a otro momento.\n\nRepite interiormente:\n\n«Honro mi historia, aprendo de ella y elijo vivir el presente».\n\nPermanece unos instantes en silencio.",
    },
    avanzado: {
      practiceTitle: "Práctica — 20 minutos",
      practiceBody: "- 5 minutos: estudio y reflexión de las enseñanzas.\n- 10 minutos: introspección profunda.\n- 5 minutos: meditación.\n\nDurante la introspección:\n\n1. Identifica una experiencia pasada que todavía influya en tus decisiones.\n2. Observa qué creencias nacieron de ella.\n3. Reconoce qué emociones aparecen cuando la recuerdas.\n4. Diferencia lo que sucedió entonces de lo que está sucediendo ahora.\n5. Pregúntate qué decisión tomarías hoy si no estuvieras condicionado por aquella experiencia.",
      meditationTitle: "Meditación de 5 minutos",
      meditationBody: "Meditación de 5 minutos\n\nAdopta una postura estable y cómoda.\n\nSiente el cuerpo y observa la respiración.\n\nPermite que aparezcan recuerdos sin intentar modificarlos.\n\nObserva cómo la mente construye imágenes, pensamientos y emociones alrededor de ellos.\n\nReconoce que puedes recordar una experiencia sin tener que revivirla constantemente.\n\nLleva suavemente la atención al cuerpo y a las sensaciones presentes.\n\nRepite interiormente:\n\n«Mi pasado forma parte de mi historia, pero no determina todas mis posibilidades».\n\nPermanece en silencio, regresando al momento presente.",
    },
    experto: {
      practiceTitle: "Práctica — 25–30 minutos",
      practiceBody: "- 5 minutos: contemplación profunda de las enseñanzas.\n- 5–10 minutos: autoindagación.\n- 15–20 minutos: meditación.\n\nAutoindagación\n\nInvestiga la relación entre memoria, identidad y libertad.\n\n- ¿Qué experiencias siguen definiendo la imagen que tengo de mí mismo?\n- ¿Qué historias personales repito mentalmente?\n- ¿Me identifico con una versión antigua de mí?\n- ¿Qué temores actuales proceden de experiencias que ya terminaron?\n- ¿Quién soy cuando dejo de definirme exclusivamente por mi pasado?",
      meditationTitle: "Meditación de 15–20 minutos",
      meditationBody: "Meditación de 15–20 minutos\n\nAdopta una postura estable y permite que la respiración encuentre su ritmo natural.\n\nObserva los pensamientos y recuerdos que aparecen.\n\nReconoce cómo la memoria construye imágenes de lo que sucedió y cómo la mente las relaciona con el presente.\n\nNo intentes borrar los recuerdos ni luchar contra ellos.\n\nObserva la diferencia entre recordar una experiencia y estar viviendo esa experiencia nuevamente.\n\nInvestiga silenciosamente:\n\n«¿Puedo observar mi pasado sin quedar atrapado en él?»\n\n«¿Puedo permitir que cada momento sea una experiencia nueva?»\n\n«¿Necesito seguir siendo la persona que fui ayer?»\n\nRegresa a la respiración y a las sensaciones del cuerpo.\n\nPermanece en una observación consciente, abierta y sin juicio.\n\nLa finalidad no es negar nuestra historia, sino desarrollar una relación más libre con ella.",
    },
  },
};

export function buildMuladharaDay10ModalitiesCreate(): Prisma.EditorialDayModalityCreateWithoutDayInput[] {
  return buildMuladharaSharedDayModalities(DAY);
}
