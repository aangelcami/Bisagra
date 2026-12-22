// Contenido que rota cada día: frases, historias de deportistas y consejos.

// Número de día estable a partir de "YYYY-MM-DD" (cambia exactamente una vez al día).
export function dayNumber(dateStr) {
  return Math.floor(new Date(dateStr + "T00:00:00Z").getTime() / 86400000);
}

// Elige un elemento que cambia cada día; `salt` desfasa listas distintas; `shift` permite «otra».
export function pickDaily(list, dateStr, salt = 0, shift = 0) {
  const n = dayNumber(dateStr) + salt + shift;
  return list[((n % list.length) + list.length) % list.length];
}

export const EXTRA_QUOTES = [
  "Hoy no hace falta ganar a nadie: solo ser un poco mejor que ayer.",
  "La rodilla se recupera por días; la confianza, por días también.",
  "Los días lentos también cuentan: están sosteniendo todo lo demás.",
  "Medir es avanzar: lo que anotas hoy será tu prueba mañana.",
  "Ser constante es más fuerte que ser intenso.",
  "No compares tu semana 3 con la semana 30 de nadie.",
  "Tu cuerpo está reparando mientras tú descansas: déjalo trabajar.",
  "Un paso pequeño hecho hoy pesa más que uno grande que se queda en idea.",
  "Pedir ayuda es parte de la rehabilitación, no una señal de debilidad.",
  "La fuerza también se construye en los días en que no te apetece.",
  "Cuidar la técnica hoy es evitar problemas dentro de seis meses.",
  "Lo que haces cuando nadie mira es lo que te devuelve al campo.",
  "Se vuelve más fuerte quien aprende a escuchar a su rodilla.",
  "Cada repetición bien hecha es un mensaje de confianza a tu rodilla.",
  "Tener paciencia no es esperar: es seguir haciendo lo correcto mientras tanto.",
  "El progreso no siempre se nota día a día, pero se nota mes a mes.",
  "Hoy toca hacer lo que toca. Mañana, un poco más.",
  "Una mala jornada no borra las buenas semanas.",
  "Prepárate para volver mejor, no solo para volver.",
  "Tu historia de recuperación la estás escribiendo tú, ejercicio a ejercicio.",
  "Descansar a tiempo también es entrenar.",
  "Mejorar la rodilla es mejorar también tu cabeza: ambos trabajan juntos.",
  "Respira, repite y vuelve a empezar: la recuperación es un proceso, no una carrera.",
  "La disciplina de hoy es la libertad de mañana.",
  "El objetivo no es la perfección, es la dirección.",
  "Entre el dolor de hoy y el campo de mañana hay un camino, y ya estás en él.",
  "Quien aprende a recuperarse aprende a rendir.",
  "Los grandes regresos empiezan con ejercicios aburridos y bien hechos.",
  "Vuelve cuando estés listo, no cuando tengas prisa.",
  "Hoy, un registro más. Eso ya es ganar.",
];

// Historias reales y contrastadas. Texto prudente: cada recuperación es distinta.
export const ATHLETES = [
  {
    name: "Zlatan Ibrahimović",
    sport: "Fútbol",
    injury: "Rotura de LCA",
    back: "≈ 6,5 meses",
    text: "En abril de 2017, con 35 años, se lesionó la rodilla jugando con el Manchester United y se rompió el ligamento cruzado anterior. Volvió a jugar unos seis meses y medio después y siguió compitiendo al máximo nivel varios años más, hasta retirarse en 2023 con 41.",
  },
  {
    name: "Ronaldo Nazário",
    sport: "Fútbol",
    injury: "Rotura del tendón rotuliano",
    back: "≈ 2 años",
    text: "Se rompió el tendón rotuliano en 1999 y volvió a romperlo en 2000. Estuvo más de un año sin jugar y regresó en 2001. En 2002 ganó el Mundial con Brasil y fue el máximo goleador del torneo.",
  },
  {
    name: "Adrian Peterson",
    sport: "Fútbol americano",
    injury: "LCA y LCM",
    back: "≈ 9 meses",
    text: "Se rompió el ligamento cruzado anterior y el colateral interno en diciembre de 2011. Estuvo en el primer partido de la temporada siguiente y acabó 2012 con 2.097 yardas de carrera, a punto de batir el récord de la NFL, y fue elegido MVP.",
  },
  {
    name: "Lindsey Vonn",
    sport: "Esquí alpino",
    injury: "LCA, LCM y fractura de meseta tibial",
    back: "Varios años, con contratiempos",
    text: "En 2013 se rompió el LCA y el LCM y se fracturó la meseta tibial. Tuvo más lesiones por el camino, volvió a la Copa del Mundo en diciembre de 2014 y en 2018 ganó el bronce olímpico en descenso. Un caso que recuerda que las recuperaciones no siempre son lineales.",
  },
  {
    name: "Alexia Putellas",
    sport: "Fútbol",
    injury: "Rotura de LCA",
    back: "≈ 9 meses",
    text: "Se rompió el ligamento cruzado anterior en julio de 2022, justo antes de la Eurocopa. Volvió a jugar en abril de 2023 y esa temporada estuvo con la selección española en el Mundial que ganó.",
  },
  {
    name: "Thibaut Courtois",
    sport: "Fútbol",
    injury: "LCA y menisco",
    back: "≈ 9 meses",
    text: "Se rompió el ligamento cruzado anterior de la rodilla izquierda en agosto de 2023 y, ya cerca de volver, se lesionó el menisco de la otra rodilla. Volvió en mayo de 2024 y fue titular en la final de la Champions que ganó el Real Madrid.",
  },
  {
    name: "Dani Carvajal",
    sport: "Fútbol",
    injury: "LCA, ligamento colateral externo y tendón poplíteo",
    back: "≈ 8 meses",
    text: "En octubre de 2024 se rompió tres estructuras de la rodilla derecha: LCA, colateral externo y tendón poplíteo. Se operó y volvió a jugar en el Mundial de Clubes de 2025. Su camino tuvo algún contratiempo posterior, otro recordatorio de que se avanza a pasos, no en línea recta.",
  },
  {
    name: "Megan Rapinoe",
    sport: "Fútbol",
    injury: "Tres roturas de LCA",
    back: "Varias recuperaciones",
    text: "A lo largo de su carrera se rompió tres veces el ligamento cruzado anterior. Aun así, fue campeona del mundo en 2019 y ganó el Balón y la Bota de Oro del torneo.",
  },
  {
    name: "Rafael Nadal",
    sport: "Tenis",
    injury: "Problemas en el tendón rotuliano",
    back: "≈ 7 meses",
    text: "Una lesión en la rodilla izquierda lo apartó de las pistas entre junio de 2012 y febrero de 2013. Volvió y ese mismo año ganó Roland Garros y el US Open. Su rodilla le dio problemas durante toda la carrera, y aprendió a gestionarla con trabajo y paciencia.",
  },
];

export const TIPS = [
  "Dormir bien es parte de la rehabilitación: durante el sueño el cuerpo repara tejidos. Intenta mantener horarios regulares.",
  "Hidrátate a lo largo del día; los tejidos en recuperación lo agradecen.",
  "Reparte la proteína entre tus comidas del día: ayuda a mantener la masa muscular mientras la pierna descansa.",
  "Si fumas, reducirlo o dejarlo favorece la cicatrización de los tejidos. Habla con tu médico si necesitas apoyo.",
  "Eleva la pierna cuando estés sentado o tumbado: la hinchazón baja más fácil por encima del nivel del corazón.",
  "Los días con más hinchazón no son retrocesos: anótalos y comenta el patrón con tu fisio.",
  "Entrena el resto del cuerpo (brazos, espalda, core) sin cargar la rodilla: mantendrás la forma y el ánimo.",
  "Al subir escaleras: primero la pierna sana; al bajar: primero la lesionada y las muletas.",
  "Prepara tu casa: quita alfombras sueltas, ten una silla en la ducha y deja a mano lo que uses a diario.",
  "Haz las fotos de tu pierna siempre en la misma postura y con la misma luz: la comparación será mucho más útil.",
  "Apunta tus preguntas durante la semana: la consulta es corta y se olvidan.",
  "Pide ayuda: que alguien te acompañe a las sesiones o te anime marca la diferencia.",
  "Un dolor que te despierta por la noche o que va a más merece comentarlo con tu equipo, no aguantarlo.",
  "Ponte metas semanales pequeñas, por ejemplo registrar tres días seguidos.",
  "Si el tiempo y tu movilidad lo permiten, pasa un rato al aire libre: ayuda al ánimo.",
];
