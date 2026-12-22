// Comprobación automática del contenido (el «revisor» que nunca duerme).
// Se ejecuta con: npm run check   (y en cada cambio, en GitHub Actions)
// No sustituye a un profesional: detecta errores obvios y promesas que no deberían aparecer.

import { STAGES, STAGE_KEYS, EXERCISES, INJURY_NOTES, RED_FLAGS } from "../src/data/rehab.js";
import { EXTRA_QUOTES, ATHLETES, TIPS, pickDaily, dayNumber } from "../src/data/stories.js";

const errors = [];
const warns = [];
const err = (m) => errors.push(m);
const warn = (m) => warns.push(m);

const INJURY_KEYS = ["acl", "pcl", "meniscus", "lateral", "patella", "patellar_tendon", "fracture", "combined", "other"];

// Palabras que prometen resultados o suenan a diagnóstico: no deben aparecer en el contenido.
const FORBIDDEN = [
  /garantiz/i, /te curar/i, /cura(rá|ra)\b/i, /100\s?%\s*(recuperad|seguro|garantiz)/i, /sin riesgo/i,
  /diagnostic(a|o|amos)\b/i, /sustituye a tu (m[eé]dico|fisio)/i, /no necesitas (ir al|consultar)/i,
];
function lint(label, text) {
  FORBIDDEN.forEach((re) => re.test(text) && err(`${label}: contiene una expresión no permitida (${re})`));
}

// Etapas
if (STAGES.length !== 5) err("Se esperaban 5 etapas");
STAGES.forEach((s) => {
  ["label", "short", "when", "goal"].forEach((k) => !s[k] && err(`Etapa ${s.key}: falta ${k}`));
  ["focus", "avoid", "criteria", "questions"].forEach((k) => (!Array.isArray(s[k]) || s[k].length < 2) && err(`Etapa ${s.key}: ${k} necesita al menos 2 elementos`));
  lint(`Etapa ${s.key}`, JSON.stringify(s));
});

// Ejercicios
const ids = new Set();
EXERCISES.forEach((e) => {
  const L = `Ejercicio ${e.id}`;
  if (ids.has(e.id)) err(`${L}: id repetido`);
  ids.add(e.id);
  if (!e.name) err(`${L}: falta name`);
  if (!Array.isArray(e.stages) || !e.stages.length || e.stages.some((s) => !STAGE_KEYS.includes(s))) err(`${L}: etapas no válidas`);
  if (!Array.isArray(e.steps) || e.steps.length < 2) err(`${L}: necesita al menos 2 pasos`);
  if (!e.goal) err(`${L}: falta goal`);
  if (!e.dose) err(`${L}: falta dosis orientativa`);
  if (!e.short) err(`${L}: falta short (texto para la rutina)`);
  if (e.cautionBy) Object.keys(e.cautionBy).forEach((k) => !INJURY_KEYS.includes(k) && err(`${L}: cautionBy usa una lesión desconocida (${k})`));
  if (e.onlyFor) e.onlyFor.forEach((k) => !INJURY_KEYS.includes(k) && err(`${L}: onlyFor usa una lesión desconocida (${k})`));
  // Todo lo que implica impacto, carga alta o giros debe pedir visto bueno y avisar.
  const risky = /(salt|pliometr|carrera|trot|agilidad|cambio de direcci|peso muerto|curl de isquio)/i.test(e.name + " " + e.kind);
  if (risky && !e.clearance) err(`${L}: es de riesgo y debe llevar clearance: true`);
  if (e.clearance && !e.caution && !e.cautionBy) warn(`${L}: pide visto bueno pero no explica por qué (añade caution)`);
  lint(L, JSON.stringify(e));
});
STAGE_KEYS.forEach((k) => {
  const n = EXERCISES.filter((e) => e.stages.includes(k) && !e.onlyFor).length;
  if (n < 5) err(`La etapa ${k} tiene solo ${n} ejercicios generales (mínimo 5)`);
});

// Notas por lesión
INJURY_KEYS.forEach((k) => (!INJURY_NOTES[k] || !INJURY_NOTES[k].length) && err(`Faltan notas de lesión para ${k}`));
if (RED_FLAGS.length < 5) err("Faltan señales de alarma");
lint("Notas de lesión", JSON.stringify(INJURY_NOTES));

// Historias: deben ser reales, con datos básicos y sin promesas
ATHLETES.forEach((a) => {
  const L = `Deportista ${a.name || "?"}`;
  ["name", "sport", "injury", "back", "text"].forEach((k) => !a[k] && err(`${L}: falta ${k}`));
  if (a.text && a.text.length < 80) warn(`${L}: texto muy corto`);
  lint(L, JSON.stringify(a));
});
if (new Set(ATHLETES.map((a) => a.name)).size !== ATHLETES.length) err("Hay deportistas repetidos");

// Frases y consejos
const seen = new Set();
[...EXTRA_QUOTES, ...TIPS].forEach((t) => {
  if (seen.has(t)) err(`Texto repetido: «${t.slice(0, 50)}…»`);
  seen.add(t);
  lint(`Texto «${t.slice(0, 30)}…»`, t);
});

// La rotación diaria debe cambiar cada día
const base = "2026-12-01";
const a = pickDaily(ATHLETES, base, 3);
const b = pickDaily(ATHLETES, "2026-12-02", 3);
if (a === b) err("La rotación diaria de deportistas no cambia de un día a otro");
if (dayNumber("2026-12-02") - dayNumber("2026-12-01") !== 1) err("dayNumber no avanza de uno en uno");

warns.forEach((w) => console.log("AVISO:", w));
if (errors.length) {
  errors.forEach((e) => console.error("ERROR:", e));
  console.error(`\n${errors.length} error(es) en el contenido.`);
  process.exit(1);
}
console.log(`Contenido correcto: ${STAGES.length} etapas, ${EXERCISES.length} ejercicios, ${ATHLETES.length} historias, ${EXTRA_QUOTES.length} frases extra, ${TIPS.length} consejos.`);
