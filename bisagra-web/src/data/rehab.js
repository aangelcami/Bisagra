// Guía orientativa de rehabilitación de rodilla por etapas.
// Basada en guías clínicas públicas (resumidas y simplificadas):
//  - HSS: reconstrucción multiligamentosa (LCA-LCP-LCM) y reparación meniscal
//  - Sanford Health: LCP no quirúrgico y luxación rotuliana no quirúrgica
//  - Malliaras et al. 2015 / Physiopedia: tendinopatía rotuliana (carga progresiva)
//  - Literatura sobre criterios de vuelta al deporte tras LCA
// NO sustituye a tu cirujano ni a tu fisioterapeuta: ellos deciden cuándo cambias de etapa.

export const STAGES = [
  {
    key: "prehab",
    label: "Prehabilitación",
    short: "Prehab",
    when: "Antes de la cirugía",
    goal: "Llegar a la operación con la rodilla tranquila, lo más estirada y activa posible, y con el resto del cuerpo en forma.",
    focus: [
      "Bajar la hinchazón (elevar y frío)",
      "Mantener la extensión y el rango permitido",
      "Activar el cuádriceps y los glúteos",
      "Mantener en forma el resto del cuerpo",
      "Cuidar la cabeza: informarte y prepararte",
    ],
    avoid: [
      "Superar el rango o la carga que te hayan marcado",
      "Estar mucho rato de pie o caminando si la rodilla se hincha",
      "Probar la rodilla «a ver qué tal»",
    ],
    criteria: [
      "Hinchazón controlada",
      "Extensión completa o la mejor posible",
      "El cuádriceps se activa (la rótula sube al apretar el muslo)",
      "Caminas con seguridad con muletas y ortesis",
    ],
    questions: [
      "¿Cuánta carga puedo apoyar ahora en la pierna?",
      "¿Qué rango de flexión tengo permitido y cuándo se amplía?",
      "¿Qué ejercicios de cuádriceps puedo hacer antes de la operación?",
      "¿Qué tipo de injerto o de técnica se plantea y cómo cambia mi rehabilitación?",
      "¿Qué debo preparar para el postoperatorio (muletas, casa, trabajo o estudios)?",
    ],
  },
  {
    key: "e1",
    label: "Etapa 1 · Protección",
    short: "Etapa 1",
    when: "≈ semanas 0–6 tras operar",
    goal: "Proteger lo operado, controlar dolor e hinchazón, conseguir la extensión completa y empezar a mover la rodilla dentro del rango permitido.",
    focus: [
      "Controlar dolor e hinchazón",
      "Extensión completa y flexión hasta el rango permitido",
      "Despertar el cuádriceps",
      "Caminar con muletas con la carga indicada",
    ],
    avoid: [
      "Apoyar más carga de la indicada",
      "Poner una almohada bajo la rodilla para descansar o dormir",
      "Calor local sobre la rodilla",
      "Forzar la flexión",
      "Fuerza activa de isquiotibiales (flexionar contra resistencia)",
      "Fuerzas que empujen la rodilla hacia dentro",
    ],
    criteria: [
      "Dolor e hinchazón controlados",
      "Elevación de pierna recta sin que la rodilla se doble (sin «retraso extensor»)",
      "Flexión de 0 a 90° mantenida",
      "Rótula con buena movilidad",
      "Dominas tu programa de ejercicios en casa",
    ],
    questions: [
      "¿Cuánto peso puedo cargar y hasta cuándo debo llevar la ortesis bloqueada?",
      "¿Hasta cuántos grados puedo flexionar esta semana?",
      "¿Cuándo puedo empezar con bicicleta estática o ejercicios con el pie apoyado?",
      "¿Qué señales de alarma debo vigilar en la herida?",
      "¿Cuándo es la siguiente revisión?",
    ],
  },
  {
    key: "e2",
    label: "Etapa 2 · Movilidad y control",
    short: "Etapa 2",
    when: "≈ semanas 7–12",
    goal: "Caminar con normalidad, recuperar casi todo el rango y empezar a ganar fuerza con el pie apoyado (cadena cerrada).",
    focus: [
      "Marcha normal, sin ayudas ni cojera",
      "Flexión hasta ≈ 130° y extensión completa",
      "Fuerza de cuádriceps y glúteos con el pie apoyado",
      "Equilibrio y control de la rodilla",
    ],
    avoid: [
      "Curl de isquiotibiales con resistencia (según lesión, hasta que te lo permitan)",
      "Estar muchas horas de pie o caminando",
      "Giros y pivotes",
      "Fuerzas que lleven la rodilla hacia dentro",
    ],
    criteria: [
      "Marcha normal sin ayudas",
      "Rango de movimiento cercano al completo (≈ 0–130°)",
      "Cuádriceps con ≈ 70 % de la fuerza del otro lado",
      "Subes un escalón de ≈ 20 cm con control",
      "Dolor controlado y poca hinchazón",
    ],
    questions: [
      "¿Cuándo puedo dejar las muletas y desbloquear la ortesis?",
      "¿Hasta qué profundidad puedo hacer prensa o sentadilla?",
      "¿Cuándo puedo empezar a trabajar los isquiotibiales?",
      "¿Cuándo haremos un test de fuerza del cuádriceps?",
      "¿Puedo nadar o hacer ejercicio en el agua?",
    ],
  },
  {
    key: "e3",
    label: "Etapa 3 · Fuerza",
    short: "Etapa 3",
    when: "≈ semanas 13–24",
    goal: "Ganar fuerza y control en una sola pierna, bajar escalones sin compensar y preparar el inicio de la carrera.",
    focus: [
      "Fuerza unilateral (una pierna)",
      "Control de la rodilla al bajar escalones y aterrizar",
      "Equilibrio con perturbaciones",
      "Preparar saltos suaves y el trote (con visto bueno)",
    ],
    avoid: [
      "Giros bruscos y cambios de dirección",
      "La rodilla que se va hacia dentro al bajar o aterrizar",
      "Sentadillas o zancadas profundas con carga si fue una reparación de menisco (hasta que lo autoricen)",
      "Aumentar de golpe carga o volumen",
    ],
    criteria: [
      "Rango completo y sin hinchazón con la actividad",
      "Sentadilla simétrica, sin desviarse hacia el lado sano",
      "Bajas un escalón de ≈ 20 cm con control",
      "Fuerza de cuádriceps y de isquiotibiales ≈ 85 % del otro lado",
    ],
    questions: [
      "¿Cuándo puedo empezar a trotar y con qué criterio?",
      "¿Qué resultado tuvo mi test de fuerza (porcentaje respecto a la otra pierna)?",
      "¿Qué ejercicios de salto puedo empezar?",
      "¿Cuándo puedo dejar la ortesis funcional?",
      "¿Qué debo mejorar para pasar a la última etapa?",
    ],
  },
  {
    key: "e4",
    label: "Etapa 4 · Vuelta al deporte",
    short: "Etapa 4",
    when: "≈ semana 25 en adelante",
    goal: "Recuperar potencia, agilidad y confianza, y volver a tu deporte de forma gradual y con pruebas superadas.",
    focus: [
      "Potencia, saltos y aterrizajes",
      "Agilidad, frenadas y cambios de dirección",
      "Gestos propios de tu deporte",
      "Confianza: volver a fiarte de tu rodilla",
    ],
    avoid: [
      "Ir demasiado rápido: sube volumen y carga poco a poco",
      "Competir sin haber superado las pruebas de vuelta al deporte",
      "Saltarte el mantenimiento de fuerza cuando ya te sientas bien",
    ],
    criteria: [
      "Fuerza de cuádriceps ≥ 90 % del otro lado",
      "Rango completo y sin hinchazón",
      "Sin fallos ni sensación de inestabilidad",
      "Pruebas de salto y de vuelta al deporte superadas",
      "Te sientes preparado (confianza psicológica)",
    ],
    questions: [
      "¿Qué pruebas necesito superar para volver al deporte?",
      "¿Cómo hacemos la vuelta: entreno sin contacto, con contacto, partido?",
      "¿Necesito ortesis para competir?",
      "¿Qué plan de mantenimiento me recomiendas?",
      "¿Qué señales deberían hacerme parar?",
    ],
  },
];

export const STAGE_KEYS = STAGES.map((s) => s.key);

export function stageByKey(key) {
  return STAGES.find((s) => s.key === key) || STAGES[0];
}

// Etapa sugerida a partir de la fase (antes/después de operar) y la fecha de cirugía.
// Es solo una referencia: el calendario real lo marca tu equipo médico.
export function autoStage(phase, surgeryDate, todayStr) {
  if (phase === "prehab") return "prehab";
  if (!surgeryDate) return "e1";
  const days = Math.floor(
    (new Date(todayStr + "T00:00:00Z").getTime() - new Date(surgeryDate + "T00:00:00Z").getTime()) / 86400000
  );
  if (isNaN(days) || days < 0) return "e1";
  const weeks = days / 7;
  if (weeks < 7) return "e1";
  if (weeks < 13) return "e2";
  if (weeks < 25) return "e3";
  return "e4";
}

export function weeksSince(surgeryDate, todayStr) {
  if (!surgeryDate) return null;
  const days = Math.floor(
    (new Date(todayStr + "T00:00:00Z").getTime() - new Date(surgeryDate + "T00:00:00Z").getTime()) / 86400000
  );
  if (isNaN(days) || days < 0) return null;
  return Math.floor(days / 7);
}

// Notas por tipo de lesión (claves = INJURY_TYPES de la app)
export const INJURY_NOTES = {
  acl: [
    "Prioriza desde el primer día la extensión completa y la activación del cuádriceps.",
    "Pregunta a tu fisio qué rango de extensión con peso (máquina de cuádriceps sentado) te permite en cada etapa.",
    "Según el injerto (isquiotibiales, tendón rotuliano o cuádriceps) cambian las precauciones: pregunta cuál es el tuyo. Con injerto de isquiotibiales se evita estirar o forzar esos músculos al principio.",
  ],
  pcl: [
    "En el LCP la carga sobre el ligamento aumenta cuanto más flexionas con peso: se progresa por ángulos pequeños primero.",
    "Evita la hiperextensión y trabajar los isquiotibiales de forma aislada hasta que te lo autoricen (en protocolos publicados, hacia las 12 semanas).",
    "Esto describe el LCP tratado sin cirugía (grados I–II). Si te han operado, manda el protocolo de tu cirujano.",
  ],
  meniscus: [
    "En una reparación de menisco se limita la flexión profunda con carga (más de ≈ 90°) durante los primeros ≈ 3 meses, y se evitan giros y pivotes.",
    "La meniscectomía (quitar parte del menisco) suele tener plazos más cortos que la reparación: sigue lo que te indique tu cirujano.",
    "Fuerza activa de isquiotibiales: se evita en las primeras semanas tras una reparación.",
  ],
  lateral: [
    "En lesiones de ligamentos laterales se evitan fuerzas que empujen la rodilla hacia dentro (valgo) o hacia fuera (varo) con peso.",
    "Cuidado con ejercicios de aducción de cadera con resistencia en los primeros tiempos.",
  ],
  patella: [
    "Tras una luxación de rótula se trabaja sobre todo el cuádriceps y los glúteos laterales (cadera). La recuperación suele llevar de 10 a 16 semanas.",
    "No empujes la rótula hacia fuera en las movilizaciones y evita movimientos que la «saquen» de su sitio.",
  ],
  patellar_tendon: [
    "Si tienes tendinopatía (sobrecarga), el tratamiento es carga progresiva: isométricos → fuerza lenta y pesada → saltos. Se llama etapa por analogía; no hay cirugía.",
    "Si tienes una ROTURA del tendón (operada), no sigas esta pauta: manda el protocolo de tu cirujano, que es más restrictivo.",
  ],
  fracture: [
    "Con fractura o edema óseo la carga la marca tu cirujano; casi todo se hace sin cargar hasta que lo autorice.",
    "Toma como válidos solo los ejercicios sin peso en las primeras etapas y consulta cada progresión.",
  ],
  combined: [
    "Las lesiones multiligamentosas suelen seguir un ritmo más conservador: en protocolos publicados, las primeras ≈ 6 semanas tras la reconstrucción combinan carga muy limitada con muletas, ortesis bloqueada y flexión de 0 a 90°, y no se plantea volver al deporte antes de ≈ 6 meses.",
    "Se evita la fuerza de isquiotibiales aislada y los movimientos que «tiren hacia atrás» de la tibia hasta que tu cirujano lo autorice.",
    "Cualquier cambio de etapa lo decide tu equipo: aquí tienes referencias, no un calendario.",
  ],
  other: [
    "Pauta general: sigue siempre las indicaciones de tu cirujano y tu fisio y ajusta lo que ves aquí a ellas.",
  ],
};

export const RED_FLAGS = [
  "Dolor, hinchazón, calor o enrojecimiento en la pantorrilla (posible trombosis)",
  "Pie o pierna fríos, pálidos o azulados, o hormigueo y pérdida de sensibilidad",
  "Fiebre, herida roja, caliente o que supura",
  "Dificultad para respirar o dolor en el pecho (urgencias, llama al 112)",
  "Rodilla que se bloquea o «se va» de repente",
  "Dolor que va a más, te despierta por la noche o no cede con reposo",
  "Hinchazón que aumenta de golpe",
];

export const RETURN_TO_SPORT = [
  "Fuerza de cuádriceps ≥ 90 % respecto a la otra pierna",
  "Rango completo y sin hinchazón después de entrenar",
  "Sin fallos ni sensación de inestabilidad",
  "Superar pruebas de salto y pruebas específicas de vuelta al deporte",
  "Sentirte preparado: la confianza psicológica influye en el riesgo de volver a lesionarte",
  "Tiempo: tras LCA, esperar entre 6 y 9 meses (o más) se asocia con menos nuevas lesiones; en lesiones multiligamentosas, lo habitual es tardar más",
];

export const GUIDE_SOURCES = [
  { label: "HSS · Reconstrucción multiligamentosa de rodilla (guía clínica)", url: "https://www.hss.edu/files/HSSRehabilitationClinicalGuidelines-Knee-Multiligament-Reconstruction-ACL-PCL-MCL-Post-operative.pdf" },
  { label: "HSS · Reparación de menisco (guía clínica)", url: "https://www.hss.edu/files/HSSRehabilitationClinicalGuidelines-Knee-MeniscusRepair-Post-operative.pdf" },
  { label: "Sanford Health · LCP sin cirugía", url: "https://www.sanfordhealth.org/-/media/org/files/medical-professionals/resources-and-education/3-pcl-nonoperative-rehabilitation-guideline.pdf" },
  { label: "Sanford Health · Luxación de rótula sin cirugía", url: "https://www.sanfordhealth.org/-/media/org/files/medical-professionals/resources-and-education/non-operative-patellar-dislocation.pdf" },
  { label: "Physiopedia · Tendinopatía rotuliana", url: "https://www.physio-pedia.com/Patellar_Tendinopathy" },
];

// ---------------------------------------------------------------------------
// Ejercicios
// campos: id, name, stages[], kind, goal, steps[], dose, short (para la rutina)
// opcionales: caution, cautionBy{tipoLesion: texto}, onlyFor[], clearance (necesita visto bueno), usesRange
// ---------------------------------------------------------------------------
const ALL = ["prehab", "e1", "e2", "e3", "e4"];

const E = (id, name, stages, kind, goal, steps, dose, short, extra = {}) => ({
  id, name, stages, kind, goal, steps, dose, short, ...extra,
});

export const EXERCISES = [
  // ---------- Base: prehab y primeras etapas ----------
  E("ankle", "Bombeo de tobillo", ["prehab", "e1", "e2"], "Circulación",
    "Favorece la circulación y ayuda a reducir la hinchazón.",
    ["Túmbate o siéntate con la pierna elevada, por encima del nivel del corazón si puedes.",
     "Lleva la punta del pie hacia ti y luego hacia delante, de forma lenta y amplia.",
     "Mueve solo el tobillo; la rodilla se queda quieta."],
    "20–30 repeticiones, varias veces al día", "20–30 rep., varias veces al día"),

  E("edema", "Frío y elevación", ["prehab", "e1", "e2"], "Control de hinchazón",
    "Bajar la hinchazón y el dolor, sobre todo después de ejercitarte.",
    ["Eleva la pierna por encima del nivel del corazón, con el talón apoyado.",
     "Aplica frío envuelto en una tela fina (nunca directo sobre la piel).",
     "Retíralo si la piel se pone muy roja o se adormece."],
    "15–20 minutos, varias veces al día y tras ejercitarte", "15–20 min, varias veces al día",
    { caution: "Sigue las indicaciones de tu equipo sobre el frío y los vendajes." }),

  E("quad", "Activación de cuádriceps (isométrico)", ["prehab", "e1", "e2"], "Fuerza suave",
    "Mantener el músculo «despierto»: un cuádriceps que se activa bien suele facilitar todo lo que viene después.",
    ["Siéntate o túmbate con la pierna lo más estirada que te permita la ortesis.",
     "Aprieta el muslo como si quisieras empujar la parte de atrás de la rodilla contra la cama o una toalla enrollada.",
     "Mantén 5–10 segundos, y relaja."],
    "10 repeticiones de 5–10 s, 3 veces al día", "10 × 5–10 s, 3 veces al día",
    { caution: "Sin dolor. Si notas que el músculo «no responde» o la rótula no sube, díselo a tu fisio." }),

  E("slr", "Elevación de pierna recta", ["prehab", "e1", "e2"], "Fuerza suave",
    "Fortalecer el cuádriceps y la cadera sin doblar la rodilla.",
    ["Túmbate boca arriba con la pierna sana doblada y apoyada.",
     "Aprieta el cuádriceps y mantén la rodilla totalmente estirada (con la ortesis como te indiquen).",
     "Sube la pierna unos 30–40 cm, mantén 2 s y baja despacio."],
    "3 series de 10", "3 × 10",
    { caution: "Solo si tu fisio lo ha autorizado y la rodilla se queda recta al subir, sin doblarse. Si no puedes mantenerla recta, para.",
      cautionBy: { patellar_tendon: "Si tienes una rotura del tendón rotuliano o está operado, consúltalo antes: suele restringirse al principio." } }),

  E("hipabd", "Abducción de cadera tumbado de lado", ["prehab", "e1", "e2", "e3"], "Cadera",
    "Fortalecer glúteo medio y mantener la cadera estable.",
    ["Túmbate sobre el lado sano con la pierna de arriba recta.",
     "Sube la pierna hacia el techo sin girar la cadera hacia atrás.",
     "Baja despacio sin cruzarla hacia delante."],
    "3 series de 10–15", "3 × 10–15",
    { caution: "Mantén la rodilla recta y no cruces la pierna hacia el lado contrario.",
      cautionBy: { lateral: "En lesiones de ligamento lateral, no uses peso extra ni resistencia sin que lo autorice tu fisio." } }),

  E("heelprop", "Extensión pasiva (talón apoyado)", ["prehab", "e1", "e2"], "Movilidad",
    "Mantener o recuperar la extensión completa, clave para andar bien.",
    ["Siéntate con el talón sobre una toalla enrollada o un reposapiés, con la rodilla en el aire.",
     "Relaja el muslo y deja que la gravedad estire la rodilla.",
     "Respira lento durante unos minutos."],
    "5 minutos, 3–4 veces al día", "5 min, 3–4 veces al día",
    { caution: "Deja que actúe la gravedad: no empujes la rodilla con las manos.",
      cautionBy: { pcl: "En el LCP evita la hiperextensión: solo hasta la extensión completa.",
                   combined: "Si hay lesión del LCP, evita la hiperextensión: solo hasta la extensión completa." } }),

  E("slides", "Flexión asistida (deslizar el talón)", ["prehab", "e1", "e2"], "Movilidad",
    "Ganar flexión poco a poco dentro del rango que te han permitido.",
    ["Túmbate o siéntate con la pierna apoyada sobre una superficie lisa.",
     "Desliza el talón hacia ti, doblando la rodilla despacio, hasta tu límite de hoy.",
     "Mantén 5 s en el punto máximo y vuelve a estirar."],
    "10 repeticiones", "10 rep., 2–3 veces al día",
    { usesRange: true, caution: "No superes nunca el rango que te ha marcado tu equipo médico." }),

  E("patella", "Movilización suave de la rótula", ["prehab", "e1", "e2"], "Movilidad",
    "Mantener la rótula libre para que la rodilla se doble y se estire bien.",
    ["Con la pierna relajada y estirada, apoya los dedos en los bordes de la rótula.",
     "Muévela con suavidad hacia arriba/abajo y hacia los lados.",
     "Sin dolor y sin forzar."],
    "1–2 minutos, 2–3 veces al día", "1–2 min, 2–3 veces al día",
    { caution: "Evítalo si hay mucha hinchazón o dolor.",
      cautionBy: { patella: "Tras una luxación no la empujes hacia fuera: pide a tu fisio que te enseñe el gesto." } }),

  E("core", "Activación del abdomen (core)", ["prehab", "e1", "e2"], "Core",
    "Mantener el tronco fuerte mientras la rodilla descansa.",
    ["Boca arriba, con la pierna sana doblada y la lesionada apoyada y estirada.",
     "Inspira y, al soltar el aire, encoge el abdomen como si cerraras una cremallera.",
     "Mantén 5 s y repite."],
    "10 repeticiones de 5 s", "10 × 5 s, a diario"),

  E("upper", "Tren superior con banda o mancuernas", ["prehab", "e1", "e2"], "Forma general",
    "Mantener la forma física general y el ánimo mientras la rodilla se protege.",
    ["Sentado en una silla estable, con la pierna lesionada apoyada y la ortesis puesta.",
     "Haz remo con banda elástica y press de hombros con mancuernas ligeras.",
     "Mantén la espalda recta y no uses la pierna lesionada para estabilizarte."],
    "2–3 series de 10–15, 2–3 días por semana", "2–3 × 10–15, 2–3 días/semana"),

  E("cross", "Entrenar la pierna sana", ["prehab", "e1", "e2", "e3"], "Fuerza",
    "Mantener masa muscular y fuerza; entrenar la pierna sana puede ayudar a conservar algo de fuerza en la lesionada.",
    ["Sentado, haz prensa o extensión/curl solo con la pierna sana.",
     "Apoya la pierna lesionada fuera de la máquina, sin hacer fuerza ni cargar.",
     "Series con buena técnica y sin llegar al fallo."],
    "3 series de 8–12, 2 días por semana", "3 × 8–12, 2 días/semana",
    { caution: "Asegúrate de que la pierna lesionada no soporta carga ni hace fuerza en la máquina." }),

  E("gait", "Marcha con muletas: técnica", ["prehab", "e1"], "Marcha",
    "Caminar con seguridad respetando la carga que te han indicado.",
    ["Adelanta las muletas y luego la pierna lesionada, apoyando solo el peso permitido.",
     "Para subir escaleras: primero la pierna sana; para bajar: primero las muletas y la lesionada.",
     "Da pasos cortos y mira al frente."],
    "Cada vez que camines", "A diario",
    { caution: "Sigue exactamente la carga que te indique tu cirujano." }),

  E("mind", "Respiración y visualización", ALL, "Cabeza",
    "Reducir la ansiedad y entrenar la confianza; la preparación psicológica influye en cómo vuelves.",
    ["Siéntate cómodo y respira lento (inspira 4 s, espira 6 s).",
     "Visualiza movimientos fluidos de tu rodilla: caminar, subir un escalón, tu deporte.",
     "Termina pensando una meta pequeña para mañana."],
    "5 minutos al día", "5 min al día"),

  // ---------- Etapa 1 ----------
  E("sq", "Cuádriceps en arco corto", ["e1", "e2"], "Fuerza suave",
    "Trabajar el cuádriceps en los últimos grados de extensión.",
    ["Tumbado, coloca un rodillo o toalla enrollada bajo la rodilla (solo durante el ejercicio).",
     "Estira la rodilla levantando el talón hasta quedar recta; aprieta el muslo 2 s.",
     "Baja controlado."],
    "3 series de 10", "3 × 10",
    { clearance: true,
      caution: "Solo si tu equipo lo autoriza: en algunas cirugías se restringe al principio. Nunca descanses con la rodilla apoyada doblada sobre un rodillo.",
      cautionBy: { acl: "Pregunta qué arco de extensión te permiten (en muchos casos solo el tramo final).",
                   patellar_tendon: "Si tienes una rotura o la han operado, espera a que tu cirujano lo permita." } }),

  E("bike1", "Bicicleta estática suave", ["e1", "e2"], "Cardio y movilidad",
    "Ganar movilidad y circulación sin impacto.",
    ["Siéntate con el sillín alto y pedalea sin resistencia.",
     "Si aún no llegas a dar la vuelta completa, balancea hacia delante y atrás.",
     "Para si notas dolor o aumenta la hinchazón."],
    "5–10 minutos, sin resistencia", "5–10 min, sin resistencia",
    { clearance: true,
      caution: "Se suele empezar al alcanzar ≈ 85–90° de flexión y con permiso de tu fisio.",
      cautionBy: { fracture: "Con fractura o edema óseo, solo cuando te autoricen la carga." } }),

  // ---------- Etapa 2 ----------
  E("iso60", "Isométrico de cuádriceps a 60°", ["e2", "e3"], "Fuerza",
    "Ganar fuerza de cuádriceps sin mover la articulación.",
    ["Sentado, con la rodilla doblada unos 60° y el pie apoyado o en una máquina con tope.",
     "Empuja de forma progresiva sin mover la pierna.",
     "Mantén 5–10 s y descansa."],
    "5 repeticiones de 10 s", "5 × 10 s",
    { caution: "Aumenta la intensidad poco a poco y sin dolor." }),

  E("tke", "Extensión terminal con banda", ["e2", "e3"], "Fuerza",
    "Fortalecer el cuádriceps para llegar bien a la extensión completa al andar.",
    ["De pie frente a un anclaje, con la banda alrededor de la parte trasera de la rodilla.",
     "Parte con la rodilla ligeramente flexionada y estírala hasta quedar recta, apretando el muslo.",
     "Vuelve despacio."],
    "3 series de 10–15", "3 × 10–15",
    { caution: "Ten una pared o barandilla cerca para apoyarte." }),

  E("legpress", "Prensa de piernas (rango corto)", ["e2", "e3"], "Fuerza",
    "Ganar fuerza de piernas con el pie apoyado y control del rango.",
    ["Siéntate con la espalda apoyada y los pies a la anchura de caderas.",
     "Empuja con ambas piernas y baja solo hasta unos 60° de flexión.",
     "Sube sin bloquear la rodilla de golpe."],
    "3 series de 10–12 con poco peso", "3 × 10–12, poco peso",
    { caution: "Respeta el rango que te permita tu equipo.",
      cautionBy: { pcl: "En el LCP no pases de ≈ 70° al principio: la carga sobre el ligamento sube con la flexión.",
                   combined: "Si hay lesión del LCP, no pases de ≈ 70° al principio.",
                   meniscus: "Tras una reparación de menisco, no pases de 90° con carga hasta que lo autorice tu cirujano." } }),

  E("stepup", "Subida a escalón", ["e2", "e3"], "Fuerza",
    "Fuerza de cuádriceps y glúteo en un gesto funcional.",
    ["Escalón bajo (15–20 cm) con barandilla o pared cerca.",
     "Sube con la pierna lesionada empujando con el talón; la rodilla sigue la punta del pie (no se va hacia dentro).",
     "Baja despacio y con control."],
    "3 series de 8–10", "3 × 8–10"),

  E("heelraise", "Elevación de talones de pie", ["e2", "e3"], "Fuerza",
    "Fortalecer la pantorrilla, esencial para caminar y correr.",
    ["De pie, apoyado en una pared o encimera.",
     "Sube de puntillas despacio y baja 3 segundos.",
     "Reparte el peso entre los dos pies al principio."],
    "3 series de 15", "3 × 15"),

  E("retro", "Marcha hacia atrás", ["e2", "e3"], "Marcha",
    "Trabajar el cuádriceps con poca carga articular.",
    ["Con espacio libre y pared o barandilla cerca, camina hacia atrás despacio.",
     "Apoya primero la punta y luego el talón, con la rodilla bien estirada.",
     "Mira por encima del hombro de vez en cuando."],
    "3–5 minutos", "3–5 min",
    { clearance: true, caution: "Solo cuando camines con normalidad y sin muletas." }),

  E("weightshift", "Transferencias de peso", ["e2"], "Equilibrio",
    "Aprender a confiar en la pierna lesionada para cargar peso.",
    ["De pie, con los pies a la anchura de caderas y cerca de una encimera.",
     "Pasa el peso despacio de una pierna a la otra, sin torcer la rodilla.",
     "Aumenta el tiempo sobre la lesionada poco a poco."],
    "3 series de 10 pasadas", "3 × 10 pasadas",
    { caution: "Respeta la carga que te hayan permitido." }),

  E("bridge", "Puente de glúteo", ["e2", "e3"], "Cadera",
    "Fortalecer glúteos y parte posterior de la cadera.",
    ["Boca arriba, con las rodillas dobladas y los pies apoyados.",
     "Sube la pelvis apretando los glúteos hasta formar una línea entre hombros, cadera y rodillas.",
     "Mantén 2 s y baja despacio."],
    "3 series de 10–12", "3 × 10–12",
    { cautionBy: { pcl: "En el LCP hazlo con las rodillas casi estiradas y los talones sobre un banco, no con flexión profunda.",
                   combined: "Si hay lesión del LCP, tu fisio puede indicarte la versión con rodillas estiradas." } }),

  E("hipstand", "Abducción de cadera de pie con banda", ["e2", "e3"], "Cadera",
    "Estabilidad de cadera y rodilla al caminar y al aterrizar.",
    ["De pie, con una banda en los tobillos y apoyado en una pared.",
     "Separa la pierna hacia el lado sin inclinar el tronco.",
     "Vuelve controlado."],
    "3 series de 10–15", "3 × 10–15"),

  E("hydro", "Ejercicio en el agua", ["e2", "e3"], "Cardio y movilidad",
    "Caminar y mover la rodilla con menos carga gracias a la flotación.",
    ["Camina por el agua a la altura del pecho o la cintura.",
     "Haz movimientos suaves de flexión y extensión dentro de tu rango.",
     "Sal si hay dolor o la herida se irrita."],
    "20–30 minutos, 2–3 veces por semana", "20–30 min, 2–3 veces/semana",
    { clearance: true, caution: "Solo con la herida completamente cicatrizada y con permiso médico." }),

  E("bike2", "Bicicleta estática", ["e2", "e3"], "Cardio y movilidad",
    "Ganar resistencia y movilidad sin impacto.",
    ["Ajusta el sillín para que la rodilla quede casi estirada abajo.",
     "Pedalea con resistencia baja y cadencia cómoda.",
     "Aumenta el tiempo antes que la resistencia."],
    "10–20 minutos", "10–20 min",
    { clearance: true, caution: "Suele permitirse la bicicleta normal al llegar a ≈ 110° de flexión." }),

  // ---------- Etapa 3 ----------
  E("squat90", "Sentadilla (hasta 90°)", ["e3", "e4"], "Fuerza",
    "Fuerza de piernas y control de la rodilla.",
    ["Pies a la anchura de hombros y espalda recta.",
     "Baja como si te sentaras, hasta unos 90° como máximo, con las rodillas alineadas con los pies.",
     "Sube empujando con todo el pie."],
    "3 series de 10", "3 × 10",
    { cautionBy: { meniscus: "Tras una reparación de menisco, no pases de 90° con carga hasta que tu cirujano lo permita.",
                   pcl: "En el LCP, los pies un poco adelantados respecto a la pared cargan menos el ligamento." } }),

  E("legpress2", "Prensa con bajada lenta", ["e3", "e4"], "Fuerza",
    "Fuerza excéntrica (al frenar), clave para bajar escaleras y aterrizar.",
    ["Empuja con las dos piernas.",
     "Retira la pierna sana y baja despacio (3–4 s) solo con la lesionada.",
     "Vuelve a subir con las dos."],
    "3 series de 8–10", "3 × 8–10"),

  E("stepdown", "Descenso de escalón controlado", ["e3", "e4"], "Control",
    "Control de la rodilla al bajar, un criterio clave para pasar de etapa.",
    ["Sube a un escalón de ≈ 15–20 cm.",
     "Baja lentamente la pierna contraria hasta rozar el suelo con el talón.",
     "Controla que la rodilla no se vaya hacia dentro y vuelve a subir."],
    "3 series de 8–10", "3 × 8–10"),

  E("splitsquat", "Zancada estática poco profunda", ["e3", "e4"], "Fuerza",
    "Fuerza unilateral con buen control.",
    ["Una pierna delante y otra detrás, de pie y con apoyo cerca.",
     "Baja unos 30–45° de flexión y sube.",
     "Mantén el tronco recto."],
    "3 series de 8", "3 × 8",
    { cautionBy: { pcl: "En el LCP, máximo ≈ 45° de flexión.",
                   meniscus: "Tras reparación de menisco, no profundices hasta que lo autorice tu cirujano." } }),

  E("sldl", "Peso muerto a una pierna", ["e3", "e4"], "Fuerza",
    "Fuerza de cadera y control en una sola pierna.",
    ["De pie sobre la pierna lesionada con la rodilla casi estirada.",
     "Inclina el tronco hacia delante llevando la otra pierna atrás, con la espalda recta.",
     "Vuelve controlado."],
    "3 series de 8 con poco peso o sin peso", "3 × 8",
    { clearance: true,
      cautionBy: { pcl: "Con la rodilla casi estirada y solo si tu fisio lo permite (se evita cargar los isquiotibiales de forma aislada).",
                   acl: "Si tu injerto es de isquiotibiales, pregúntalo antes.",
                   combined: "Pregúntalo antes: carga los isquiotibiales." } }),

  E("perturb", "Equilibrio con perturbaciones", ["e3", "e4"], "Equilibrio",
    "Reaccionar sin que la rodilla se desestabilice.",
    ["Sobre una pierna, con la rodilla ligeramente flexionada.",
     "Un compañero te da empujoncitos suaves o lanzáis y recibís una pelota.",
     "Mantén la rodilla alineada con el pie."],
    "3 series de 30–45 s", "3 × 30–45 s"),

  E("elliptical", "Elíptica", ["e3"], "Cardio",
    "Cardio con poco impacto.",
    ["Empieza con resistencia baja y zancada corta.",
     "Mantén la rodilla alineada con el pie.",
     "Aumenta el tiempo antes que la resistencia."],
    "10–20 minutos", "10–20 min",
    { clearance: true, caution: "Suele permitirse cuando subes un escalón de ≈ 20 cm sin compensar." }),

  E("pallof", "Antirrotación con banda (Pallof)", ["e3", "e4"], "Core",
    "Core estable sin girar la rodilla.",
    ["De pie, de lado al anclaje, sujeta la banda a la altura del pecho.",
     "Estira los brazos al frente sin dejar que la banda te gire.",
     "Vuelve y repite."],
    "3 series de 10 por lado", "3 × 10 por lado",
    { caution: "Pies firmes: nada de giros apoyado sobre la pierna lesionada." }),

  E("pogo", "Saltos suaves en el sitio", ["e3", "e4"], "Pliometría",
    "Primer contacto con el impacto controlado.",
    ["Con los dos pies, saltitos cortos de puntillas.",
     "Aterriza suave, rodillas alineadas con los pies.",
     "Para si hay dolor o hinchazón al día siguiente."],
    "3 series de 20 s", "3 × 20 s",
    { clearance: true, caution: "Solo con autorización de tu fisio o cirujano. Suele pedirse bajar escalones sin dolor ni desviaciones antes de empezar." }),

  E("run1", "Inicio de carrera (andar/trotar)", ["e3", "e4"], "Carrera",
    "Volver a correr de forma progresiva.",
    ["En superficie plana alterna 1 min de trote suave con 2 min de caminata.",
     "Sube el tiempo poco a poco, en días alternos.",
     "Si al día siguiente hay dolor o hinchazón, baja un escalón."],
    "10–20 minutos, días alternos", "10–20 min, días alternos",
    { clearance: true, caution: "Criterios habituales: sin dolor ni hinchazón, marcha normal y fuerza de cuádriceps > 80 % del otro lado." }),

  // ---------- Etapa 4 ----------
  E("strength", "Fuerza máxima de piernas", ["e4"], "Fuerza",
    "Llegar a la simetría de fuerza que se pide para volver al deporte.",
    ["Prensa, sentadilla y peso muerto con técnica impecable.",
     "Sube el peso poco a poco con series de 5–8 repeticiones.",
     "Revisa la simetría con tu fisio en tests de fuerza."],
    "3–4 series de 5–8, 2 veces por semana", "3–4 × 5–8, 2 veces/semana",
    { clearance: true, caution: "Solo cuando tu equipo confirme que el rango y la hinchazón lo permiten. Sube el peso poco a poco y sin dolor." }),

  E("hamcurl", "Curl de isquiotibiales", ["e3", "e4"], "Fuerza",
    "Fuerza de isquiotibiales para estabilizar la rodilla.",
    ["Tumbado boca abajo o sentado en la máquina.",
     "Flexiona la rodilla despacio y baja en 3 segundos.",
     "Empieza con poco peso y rango corto."],
    "3 series de 8–12", "3 × 8–12",
    { clearance: true,
      caution: "Pregunta cuándo puedes empezar.",
      cautionBy: { pcl: "Hacia las 12 semanas y empezando por rango corto (≈ 0–55°), según protocolos publicados.",
                   acl: "Si tu injerto es de isquiotibiales, tu cirujano marca cuándo.",
                   combined: "Se evita hasta que tu cirujano lo autorice." } }),

  E("hops", "Saltos a una pierna", ["e4"], "Pliometría",
    "Potencia y control en una pierna.",
    ["Salta y aterriza sobre la misma pierna, con la rodilla alineada con el pie.",
     "Empieza por saltos cortos y en sitio; luego hacia delante y laterales.",
     "Aterriza suave y mantén 2 s."],
    "3 series de 5–8", "3 × 5–8",
    { clearance: true, caution: "Solo con autorización de tu fisio o cirujano." }),

  E("landing", "Aterrizajes y frenadas", ["e4"], "Pliometría",
    "Aprender a frenar y aterrizar con la rodilla protegida.",
    ["Baja de un cajón bajo y aterriza con las dos piernas, flexionando cadera y rodilla.",
     "Cuando sea fácil, pasa a una pierna.",
     "La rodilla se queda alineada con el pie."],
    "3 series de 6", "3 × 6",
    { clearance: true, caution: "Solo con autorización de tu fisio o cirujano." }),

  E("agility", "Agilidad: conos y cambios de dirección", ["e4"], "Agilidad",
    "Preparar los cambios de dirección que pide tu deporte.",
    ["Empieza en línea recta y a poca velocidad.",
     "Pasa a desplazamientos laterales y luego a cambios de dirección y giros.",
     "Aumenta la velocidad solo si la rodilla responde sin dolor."],
    "6–8 repeticiones por patrón", "6–8 rep. por patrón",
    { clearance: true, caution: "Los giros y pivotes son los últimos en llegar. Solo con autorización." }),

  E("sport", "Gestos específicos de tu deporte", ["e4"], "Deporte",
    "Volver al deporte de forma progresiva.",
    ["Empieza con gestos sin oponente y sin contacto.",
     "Añade oposición y después contacto, poco a poco.",
     "Anota cómo está la rodilla al día siguiente."],
    "Según el plan pactado con tu fisio", "Según el plan de tu fisio",
    { clearance: true, caution: "Vuelve al deporte solo cuando hayas superado las pruebas con tu equipo." }),

  E("maintain", "Plan de mantenimiento en el gimnasio", ["e4"], "Fuerza",
    "Mantener la fuerza que has ganado para proteger la rodilla en el futuro.",
    ["Sentadilla, peso muerto, zancadas y core, 2–3 días por semana.",
     "Mantén el trabajo de cadera y equilibrio.",
     "Haz un test de fuerza cada cierto tiempo con tu fisio."],
    "2–3 días por semana, de forma continuada", "2–3 días/semana"),

  // ---------- Específicos: tendón rotuliano (tendinopatía) ----------
  E("pt-iso", "Isométricos del tendón rotuliano", ["prehab", "e1"], "Carga del tendón",
    "Calmar el dolor del tendón y empezar a cargarlo.",
    ["Sentado, con la rodilla a ≈ 60° y la pierna sujeta (máquina o pared).",
     "Empuja con intensidad moderada, sin mover la pierna.",
     "Mantén 45 segundos y descansa."],
    "5 repeticiones de 45 s, 2–3 veces al día", "5 × 45 s, 2–3 veces al día",
    { onlyFor: ["patellar_tendon"],
      caution: "Pauta de tendinopatía (sobrecarga). Si tienes una rotura o te han operado el tendón, no la uses." }),

  E("pt-hsr", "Fuerza lenta y pesada (tendón)", ["e2", "e3"], "Carga del tendón",
    "Reconstruir la capacidad del tendón con carga lenta y progresiva.",
    ["Prensa o sentadilla con 3 s de bajada y 3 s de subida.",
     "Peso con el que puedas hacer de 6 a 15 repeticiones.",
     "Tres días por semana, con descanso entre sesiones."],
    "3–4 series de 6–15, 3 días por semana", "3–4 × 6–15, 3 días/semana",
    { onlyFor: ["patellar_tendon"],
      caution: "Algo de molestia es aceptable si no empeora después ni al día siguiente. Pauta de tendinopatía: no para roturas." }),

  E("pt-energy", "Saltos y rebotes progresivos (tendón)", ["e3", "e4"], "Carga del tendón",
    "Preparar el tendón para almacenar y devolver energía, como en el deporte.",
    ["Empieza con rebotes de puntillas y saltos suaves en el sitio.",
     "Pasa a saltos más amplios y a una pierna.",
     "Sube el volumen solo si el dolor vuelve a su nivel normal en 24 horas."],
    "2 series de 10–20 s", "2 × 10–20 s",
    { onlyFor: ["patellar_tendon"], clearance: true, caution: "Solo con autorización. Pauta de tendinopatía." }),

  // ---------- Específicos: luxación de rótula ----------
  E("pa-ball", "Apretar un balón entre las rodillas", ["prehab", "e1", "e2"], "Fuerza suave",
    "Activar los aductores y el cuádriceps interno para estabilizar la rótula.",
    ["Sentado o tumbado, con un balón blando entre las rodillas.",
     "Aprieta suave 5 s sin dolor.",
     "Relaja y repite."],
    "10 repeticiones de 5 s", "10 × 5 s",
    { onlyFor: ["patella"] }),

  E("pa-clam", "Almeja con banda (glúteo medio)", ["e1", "e2", "e3"], "Cadera",
    "Fortalecer glúteo medio, muy importante para el control de la rótula.",
    ["Tumbado de lado, rodillas dobladas y una banda por encima de las rodillas.",
     "Abre la rodilla de arriba sin girar la pelvis.",
     "Baja despacio."],
    "3 series de 10–15", "3 × 10–15",
    { onlyFor: ["patella"], caution: "Solo si tu rango de flexión lo permite." }),
];

// Devuelve los ejercicios de una etapa filtrados según el tipo de lesión.
export function exercisesFor(stageKey, injuryType) {
  return EXERCISES.filter((e) => e.stages.includes(stageKey) && (!e.onlyFor || e.onlyFor.includes(injuryType)));
}
