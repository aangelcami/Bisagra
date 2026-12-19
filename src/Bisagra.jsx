import React, { useState, useEffect, useMemo, useRef } from "react";
import { Activity, TrendingUp, ListChecks, User, Flame, Plus, Trash2, CalendarDays, Info, Check, Camera, Share2, X, Quote, Trophy, Download, Upload, Minus, Sparkles, Printer, RefreshCw, ChevronRight } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import Chat from "./Chat";
import LegalModal, { LEGAL_SECTIONS } from "./Legal";
import { LEGAL } from "./legal.js";
import { InAppBanner, IosInstallTip, BackupReminder, DemoBanner, buildDemo } from "./Extras";
import Guide from "./Guide";
import { STAGES, stageByKey, autoStage, weeksSince } from "./data/rehab";
import { EXTRA_QUOTES, ATHLETES, TIPS, pickDaily } from "./data/stories";

// ---------- palette & type tokens ----------
const C = {
  paper: "#FFFFFF",
  card: "#F2F3F4",
  border: "#DADBDD",
  ink: "#111111",
  inkSoft: "#595C60",
  primary: "#111111",
  primaryDeep: "#111111",
  primaryLight: "#E8EAEC",
  track: "#E3E5E7",
  allowedZone: "#B3B6BA",
  alert: "#D93A0B",
  alertLight: "#FFE6DA",
  volt: "#D7FF3A",
  orange: "#FF5A1F",
};

const FONTS = `
.font-display { font-family: 'Barlow Condensed', 'Barlow', sans-serif; font-weight: 700 !important; font-style: italic; text-transform: uppercase; letter-spacing: 0.01em; }
.font-body { font-family: 'Barlow', system-ui, sans-serif; }
.label-caps { text-transform: uppercase; letter-spacing: 0.06em; font-weight: 600; }
input[type="range"] { accent-color: ${C.orange}; }
input[type="date"] { font-family: 'Barlow', system-ui, sans-serif; }
.rounded-3xl, .rounded-2xl, .rounded-xl, .rounded-lg { border-radius: 0 !important; }
[style*="box-shadow"] { box-shadow: none !important; }
input[type="date"]::-webkit-calendar-picker-indicator { margin-left: 4px; }
@keyframes fadeSlideIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
.tab-panel { animation: fadeSlideIn 0.3s ease; }
@keyframes toastIn { from { opacity: 0; transform: translate(-50%, 10px); } to { opacity: 1; transform: translate(-50%, 0); } }
.toast { animation: toastIn 0.25s ease; }
@keyframes popIn { from { opacity: 0; transform: scale(0.94) translateY(6px); } to { opacity: 1; transform: scale(1) translateY(0); } }
.pop-in { animation: popIn 0.25s ease; }
@keyframes pulseGlow { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.6; transform: scale(0.92); } }
.pulse-glow { animation: pulseGlow 1.4s ease-in-out infinite; }
button { -webkit-tap-highlight-color: transparent; transition: transform 0.12s ease; }
button:not(:disabled):active { transform: scale(0.96); }
select { -webkit-tap-highlight-color: transparent; }
::-webkit-scrollbar { width: 4px; height: 4px; }
::-webkit-scrollbar-thumb { background: ${C.border}; border-radius: 4px; }
.kp-svg { height: 175px; width: auto; }
.hero-row { display: block; }
.desk-aside, .desk-only { display: none; }
@media (min-width: 1024px) {
  .desk-shell { max-width: 72rem !important; padding: 2.5rem 2rem 3rem !important; display: flex; gap: 2.5rem; align-items: flex-start; }
  .desk-aside { display: block; width: 13.5rem; flex-shrink: 0; position: sticky; top: 2.5rem; }
  .desk-main { flex: 1; min-width: 0; }
  .desk-only { display: block; }
  .desk-hide { display: none !important; }
  .kp-svg { height: 300px; } .hero-row { display: flex; align-items: center; justify-content: space-between; padding: 0 7rem 0 2rem; } .hero-text { padding-left: 0; }
  .desk-cols { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; align-items: start; }
  .desk-cols > * { min-width: 0; }
  .desk-cols > * > :first-child { margin-top: 0 !important; }
  .desk-narrow { max-width: 42rem; }
}
`;

const GAUGE_MAX = 140;

const INJURY_TYPES = [
  { key: "acl", label: "LCA", blurb: "Rotura o reconstrucción del ligamento cruzado anterior." },
  { key: "pcl", label: "LCP", blurb: "Rotura o lesión del ligamento cruzado posterior." },
  { key: "meniscus", label: "Menisco", blurb: "Rotura o lesión del menisco." },
  { key: "lateral", label: "Laterales", blurb: "Esguince o elongación de los ligamentos colaterales." },
  { key: "patella", label: "Rótula", blurb: "Luxación o inestabilidad patelar." },
  { key: "patellar_tendon", label: "T. rotuliano", blurb: "Tendinopatía o rotura del tendón rotuliano." },
  { key: "fracture", label: "Fractura", blurb: "Fractura o edema óseo en fémur o tibia." },
  { key: "combined", label: "Combinada", blurb: "Luxación con compromiso de varios ligamentos y/o meniscos." },
  { key: "other", label: "Otra", blurb: "Otro tipo de lesión de rodilla." },
];

const SUGGESTED_EXERCISES = {
  acl: ["Activación de cuádriceps", "Movilidad de tobillo", "Elevación de pierna recta (si está autorizado)", "Flexión asistida dentro de rango permitido"],
  pcl: ["Activación de cuádriceps", "Movilidad de tobillo", "Ejercicios en cadena cerrada (según indicación)", "Flexión asistida dentro de rango permitido"],
  meniscus: ["Activación de cuádriceps", "Movilidad de tobillo", "Isométricos suaves de cuádriceps", "Flexión progresiva dentro de rango permitido"],
  lateral: ["Isométricos de cuádriceps", "Movilidad de tobillo", "Control de estabilidad lateral (según indicación)"],
  patella: ["Activación de cuádriceps (VMO)", "Movilidad de tobillo", "Control patelar (según indicación)"],
  patellar_tendon: ["Isométricos de cuádriceps", "Movilidad de tobillo", "Carga progresiva del tendón (según indicación)"],
  fracture: ["Movilidad de tobillo", "Control de edema (hielo/elevación según indicación)", "Activación muscular suave sin carga (según indicación)"],
  combined: ["Activación de cuádriceps", "Movilidad de tobillo", "Control de edema (hielo/elevación según indicación)", "Flexión asistida dentro de rango permitido"],
  other: [],
};

const MOTIVATIONAL_QUOTES = [
  "Cada grado que ganas hoy es terreno que no vuelves a perder.",
  "La paciencia también es parte del entrenamiento.",
  "No estás retrocediendo, estás reconstruyendo desde la base.",
  "Un buen día de recuperación vale tanto como un buen entrenamiento.",
  "Tu cuerpo está trabajando aunque todavía no lo veas.",
  "Ir despacio también es avanzar.",
  "Hoy no se trata de rendimiento, se trata de constancia.",
  "Lo que más cuesta, después es lo que más se nota.",
  "Cada ejercicio de hoy es una inversión en el partido de mañana.",
  "El descanso también entrena.",
  "No compares tu día 10 con el día 100 de otra persona.",
  "Vas a volver más fuerte de lo que crees.",
  "La constancia gana partidos que la prisa pierde.",
  "Escuchar a tu cuerpo también es una habilidad deportiva.",
  "Cada pequeño progreso de hoy suma para el gran objetivo.",
  "La rodilla se cura con tiempo, no con impaciencia.",
  "Estás entrenando algo que no se ve en ningún marcador: la resiliencia.",
  "Recuperarse bien también es ganar.",
  "El camino largo también lleva a la meta.",
  "No es una pausa, es una preparación.",
  "Hoy toca sumar un grado más, mañana será otro.",
  "Confía en el proceso, aunque sea lento.",
  "Todo lo que entrenas ahora lo vas a sentir en el campo.",
  "Volver mejor también es una forma de ganar.",
  "La disciplina de hoy es la libertad de movimiento de mañana.",
  "Cada día registrado es un paso más cerca del alta.",
  "No estás solo en esto, tu equipo médico también suma.",
  "El mejor entrenamiento de hoy es el que cuidas, no el que fuerzas.",
  "Vas a volver a jugar. Hoy toca preparar el terreno.",
  "Ser constante hoy es la mejor táctica para volver fuerte.",
];

const ONBOARDING_ITEMS = [
  { icon: Activity, title: "Hoy", desc: "Registra tu flexión, dolor y ejercicios cada día." },
  { icon: Camera, title: "Fotos", desc: "Guarda una foto diaria y compara tu evolución." },
  { icon: TrendingUp, title: "Progreso", desc: "Consulta tus gráficas y comparte un resumen con tu equipo médico." },
  { icon: ListChecks, title: "Rutina", desc: "Organiza los ejercicios que te indique tu fisioterapeuta." },
  { icon: Sparkles, title: "Asistente", desc: "Conversa con una IA para resolver dudas y mejorar tu rutina." },
  { icon: User, title: "Perfil", desc: "Ajusta tu lesión, tu rango permitido y haz copias de seguridad." },
];

function KneePlate() {
  const femur = "M112 0 C110 60 104 100 92 140 C78 160 74 188 92 200 C108 210 130 204 150 196 C170 204 192 210 208 200 C226 188 222 160 208 140 C196 100 190 60 188 0 Z";
  const tibia = "M84 226 C100 218 130 222 150 224 C170 222 200 218 216 226 C220 236 214 244 206 246 C200 280 196 320 192 360 L108 360 C104 320 100 280 94 246 C86 244 80 236 84 226Z";
  return (
    <svg viewBox="0 0 320 360" className="kp-svg" role="img" aria-label="Lámina anatómica de la rodilla en vista anterior: fémur, rótula, tibia, meniscos y ligamentos cruzados" style={{ display: "block" }}>
      <defs>
        <pattern id="kp-hatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><line x1="0" y1="0" x2="0" y2="4" stroke="#fff" strokeWidth=".7" /></pattern>
        <linearGradient id="kp-fade" x1="0" x2="1"><stop offset="0" stopColor="#fff" /><stop offset=".5" stopColor="#000" /><stop offset="1" stopColor="#fff" /></linearGradient>
        <mask id="kp-shade"><rect width="320" height="360" fill="url(#kp-fade)" /></mask>
      </defs>
      <g stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" fill="#111">
        <path d={femur} />
        <path d={tibia} />
        <path d="M68 252 C64 292 68 330 76 360 L90 360 C86 322 84 290 88 254Z" />
      </g>
      <g mask="url(#kp-shade)" fill="url(#kp-hatch)" stroke="none"><path d={femur} /><path d={tibia} /></g>
      <path d="M134 150 C138 180 144 192 150 196 C156 192 162 180 166 150" fill="#111" stroke="#fff" strokeWidth="1" />
      <path d="M92 223 C102 214 128 216 142 223 C130 231 106 232 92 223Z M158 223 C172 216 198 214 208 223 C194 232 170 231 158 223Z" fill="#fff" opacity=".9" />
      <path d="M160 172 L143 214" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M141 172 L158 214" stroke="#FF5A1F" strokeWidth="4.5" strokeLinecap="round" />
      <ellipse cx="150" cy="122" rx="27" ry="31" fill="#111" stroke="#fff" strokeWidth="1.2" />
      <ellipse cx="150" cy="122" rx="27" ry="31" fill="url(#kp-hatch)" mask="url(#kp-shade)" />
      <g stroke="#B3B6BA" strokeWidth=".8" fill="none"><path d="M192 46 H248" /><path d="M123 122 H84" /><path d="M152 192 H248" /><path d="M92 224 H90" /><path d="M196 300 H248" /></g>
      <g fontFamily="Barlow, sans-serif" fontSize="17" fill="#fff" letterSpacing="0.5">
        <text x="252" y="52">FÉMUR</text><text x="4" y="128">RÓTULA</text><text x="252" y="198" fill="#FF5A1F">LCA</text><text x="6" y="228">MENISCO</text><text x="252" y="306">TIBIA</text>
      </g>
    </svg>
  );
}

function Hero({ day, stageLabel }) {
  return (
    <div className="-mx-4 lg:mx-0 mb-4 relative overflow-hidden" style={{ background: "#111111", color: "#fff" }}>
      <div aria-hidden="true" style={{ position: "absolute", right: -30, top: 0, width: 110, height: 96, background: C.volt, transform: "skewX(-14deg)" }} />
      <div className="hero-row">
      <div className="relative px-5 pt-7 hero-text">
        <p className="label-caps text-[12px]" style={{ color: "#B3B6BA" }}>{day} · {stageLabel}</p>
        <h2 className="font-display text-5xl mt-2 leading-none" style={{ color: "#fff" }}>Hoy,<br /><span style={{ color: C.volt }}>cada grado cuenta</span></h2>
      </div>
      <div className="relative flex justify-center pb-3 pt-1 hero-plate"><KneePlate /></div>
      </div>
    </div>
  );
}

function KneeDiagram({ highlight }) {
  const on = C.primaryDeep;
  const off = "#C7D3E0";
  const c = (key) => (highlight === key || highlight === "combined" ? on : off);
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <rect x="30" y="6" width="26" height="40" rx="10" fill={C.card} stroke={C.inkSoft} strokeWidth="2" />
      <rect x="30" y="54" width="26" height="40" rx="10" fill={C.card} stroke={c("fracture")} strokeWidth="2" />
      <circle cx="66" cy="46" r="7" fill={C.card} stroke={c("patella")} strokeWidth="3" />
      <ellipse cx="43" cy="50" rx="14" ry="5" fill="none" stroke={c("meniscus")} strokeWidth="3" />
      <line x1="34" y1="44" x2="52" y2="58" stroke={c("acl")} strokeWidth="3" strokeLinecap="round" />
      <line x1="52" y1="44" x2="34" y2="58" stroke={c("pcl")} strokeWidth="3" strokeLinecap="round" />
      <line x1="28" y1="40" x2="26" y2="60" stroke={c("lateral")} strokeWidth="3" strokeLinecap="round" />
      <line x1="58" y1="40" x2="60" y2="60" stroke={c("lateral")} strokeWidth="3" strokeLinecap="round" />
      <line x1="66" y1="53" x2="61" y2="64" stroke={c("patellar_tendon")} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function toDateStr(d) {
  const yr = d.getFullYear();
  const mo = String(d.getMonth() + 1).padStart(2, "0");
  const da = String(d.getDate()).padStart(2, "0");
  return `${yr}-${mo}-${da}`;
}
function addDays(dateStr, n) {
  const d = new Date(dateStr + "T00:00:00");
  d.setDate(d.getDate() + n);
  return d;
}
function daysBetween(a, b) {
  const d1 = new Date(a + "T00:00:00");
  const d2 = new Date(b + "T00:00:00");
  return Math.round((d2 - d1) / (1000 * 60 * 60 * 24));
}
function polarToCartesian(cx, cy, r, angleDeg) {
  const a = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
}
function describeArc(cx, cy, r, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
  return ["M", start.x, start.y, "A", r, r, 0, largeArcFlag, 0, end.x, end.y].join(" ");
}
function valueToAngle(value) {
  const clamped = Math.max(0, Math.min(GAUGE_MAX, value));
  return -90 + (clamped / GAUGE_MAX) * 180;
}
function compressImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const maxW = 640;
        const scale = Math.min(1, maxW / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.7));
      };
      img.onerror = () => reject(new Error("No se pudo procesar la imagen"));
      img.src = e.target.result;
    };
    reader.onerror = () => reject(new Error("No se pudo leer el archivo"));
    reader.readAsDataURL(file);
  });
}
function dayIndex(dateStr, mod) {
  let hash = 0;
  for (let i = 0; i < dateStr.length; i++) {
    hash = (hash * 31 + dateStr.charCodeAt(i)) % mod;
  }
  return Math.abs(hash) % mod;
}

const todayStr = toDateStr(new Date());
const ALL_QUOTES = [...MOTIVATIONAL_QUOTES, ...EXTRA_QUOTES];

function escapeHtml(v) {
  return String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function computeStreakFrom(entriesObj) {
  let cursor = entriesObj[todayStr] ? todayStr : toDateStr(addDays(todayStr, -1));
  let count = 0;
  while (entriesObj[cursor]) {
    count++;
    cursor = toDateStr(addDays(cursor, -1));
  }
  return count;
}

const DEFAULT_PROFILE = {
  injuryDate: todayStr,
  surgeryDate: "",
  maxFlexion: 20,
  phase: "prehab",
  injuryType: "combined",
  rehabStage: "",
};

const TABS = [
  { key: "hoy", label: "Hoy", icon: Activity },
  { key: "fotos", label: "Fotos", icon: Camera },
  { key: "progreso", label: "Progreso", icon: TrendingUp },
  { key: "rutina", label: "Rutina", icon: ListChecks },
  { key: "asistente", label: "Asistente", icon: Sparkles },
  { key: "perfil", label: "Perfil", icon: User },
];

const STREAK_MILESTONES = [7, 14, 21, 30, 60, 90, 120, 180];

function BrandMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 512 512" aria-hidden="true">
      <defs>
        <linearGradient id="brandmark-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#111111" />
          <stop offset="1" stopColor="#111111" />
        </linearGradient>
      </defs>
      <rect width="512" height="512" rx="112" fill="url(#brandmark-bg)" />
      <path d="M96 350 A160 160 0 0 1 416 350" fill="none" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="36" strokeLinecap="round" />
      <path d="M96 350 A160 160 0 0 1 300 196" fill="none" stroke="#ffffff" strokeWidth="36" strokeLinecap="round" />
      <line x1="256" y1="350" x2="340" y2="226" stroke="#D7FF3A" strokeWidth="22" strokeLinecap="round" />
      <circle cx="256" cy="350" r="26" fill="#D7FF3A" />
    </svg>
  );
}

export default function Bisagra() {
  const [loaded, setLoaded] = useState(false);
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [exercises, setExercises] = useState([]);
  const [entries, setEntries] = useState({});
  const [newExercise, setNewExercise] = useState("");
  const [activeTab, setActiveTab] = useState("hoy");
  const [saveState, setSaveState] = useState("idle");
  const [shareState, setShareState] = useState("idle");
  const [showOnboarding, setShowOnboarding] = useState(false);
  // Información legal: se abre también con la dirección /#privacidad, /#aviso-medico o /#aviso-legal
  const hashSection = () => {
    const h = (typeof window !== "undefined" ? window.location.hash : "").replace("#", "");
    return LEGAL_SECTIONS.some((x) => x.id === h) ? h : null;
  };
  const [legal, setLegal] = useState(hashSection);
  function openLegal(id) {
    setLegal(id);
    try { window.history.replaceState(null, "", "#" + id); } catch {}
  }
  function closeLegal() {
    setLegal(null);
    try { window.history.replaceState(null, "", window.location.pathname + window.location.search); } catch {}
  }
  const [toastMsg, setToastMsg] = useState(null);
  const [storyShift, setStoryShift] = useState(0);
  const [ruView, setRuView] = useState("rutina");

  // Si la app se queda abierta de un día para otro, se refresca al volver para cambiar frase e historia.
  useEffect(() => {
    const onVis = () => {
      if (document.visibilityState === "visible" && toDateStr(new Date()) !== todayStr) window.location.reload();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const [photos, setPhotos] = useState({});
  const [photosLoaded, setPhotosLoaded] = useState(false);
  const [photosLoading, setPhotosLoading] = useState(false);
  const [photoUploading, setPhotoUploading] = useState(false);
  const [photoError, setPhotoError] = useState("");
  const [lightbox, setLightbox] = useState(null);
  const [compareBefore, setCompareBefore] = useState(null);
  const [compareAfter, setCompareAfter] = useState(null);
  const [sliderPos, setSliderPos] = useState(50);

  const [exportState, setExportState] = useState("idle");
  // Modo ejemplo: datos inventados solo en memoria; nunca se guardan (demoRef evita escrituras).
  const [demo, setDemo] = useState(false);
  const demoRef = useRef(false);
  // Copia de seguridad: fecha de la última copia y hasta cuándo se pospone el recordatorio.
  const [backupInfo, setBackupInfo] = useState({ last: "", snooze: "" });
  const [importPreview, setImportPreview] = useState(null);
  const [importState, setImportState] = useState("idle");

  const todayEntry = entries[todayStr];
  const [draft, setDraft] = useState({
    flexion: "",
    pain: 3,
    swelling: "Leve",
    exercisesDone: [],
    notes: "",
  });

  useEffect(() => {
    (async () => {
      try {
        const p = await window.storage.get("bisagra-profile", false);
        if (p?.value) setProfile({ ...DEFAULT_PROFILE, ...JSON.parse(p.value) });
      } catch (e) {}
      try {
        const ex = await window.storage.get("bisagra-exercises", false);
        if (ex?.value) setExercises(JSON.parse(ex.value));
      } catch (e) {}
      try {
        const en = await window.storage.get("bisagra-entries", false);
        if (en?.value) {
          const parsed = JSON.parse(en.value);
          setEntries(parsed);
          if (parsed[todayStr]) {
            setDraft({
              flexion: parsed[todayStr].flexion ?? "",
              pain: parsed[todayStr].pain ?? 3,
              swelling: parsed[todayStr].swelling ?? "Leve",
              exercisesDone: parsed[todayStr].exercisesDone ?? [],
              notes: parsed[todayStr].notes ?? "",
            });
          }
        }
      } catch (e) {}
      try {
        const todayPhoto = await window.storage.get(`photo:${todayStr}`, false);
        if (todayPhoto?.value) setPhotos((prev) => ({ ...prev, [todayStr]: todayPhoto.value }));
      } catch (e) {}
      try {
        const lb = await window.storage.get("bisagra-lastBackup", false);
        const sn = await window.storage.get("bisagra-backupSnooze", false);
        setBackupInfo({ last: lb?.value || "", snooze: sn?.value || "" });
      } catch (e) {}
      try {
        const ob = await window.storage.get("bisagra-onboarded", false);
        setShowOnboarding(ob?.value !== "true");
      } catch (e) {
        setShowOnboarding(true);
      }
      setLoaded(true);
    })();
  }, []);

  useEffect(() => {
    if (activeTab === "fotos" && !photosLoaded) {
      loadAllPhotos();
    }
    // eslint-disable-next-line
  }, [activeTab]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeTab]);

  useEffect(() => {
    const asc = Object.keys(photos).sort();
    if (asc.length >= 2) {
      if (!compareBefore || !photos[compareBefore]) setCompareBefore(asc[0]);
      if (!compareAfter || !photos[compareAfter]) setCompareAfter(asc[asc.length - 1]);
    }
    // eslint-disable-next-line
  }, [photos]);

  async function dismissOnboarding() {
    setShowOnboarding(false);
    try {
      await window.storage.set("bisagra-onboarded", "true", false);
    } catch (e) {}
  }

  function startDemo() {
    const d = buildDemo(todayStr, SUGGESTED_EXERCISES.acl);
    demoRef.current = true;
    setDemo(true);
    setProfile({ ...DEFAULT_PROFILE, ...d.profile });
    setExercises(d.exercises);
    setEntries(d.entries);
    const t = d.entries[todayStr];
    if (t) setDraft({ flexion: t.flexion, pain: t.pain, swelling: t.swelling, exercisesDone: t.exercisesDone, notes: t.notes });
    setPhotos({});
    setActiveTab("hoy");
    setShowOnboarding(false); // no se marca como visto: al recargar, vuelve la bienvenida
  }

  async function exitDemo() {
    demoRef.current = false;
    setDemo(false);
    setProfile(DEFAULT_PROFILE);
    setExercises([]);
    setEntries({});
    setDraft({ flexion: "", pain: 3, swelling: "Leve", exercisesDone: [], notes: "" });
    setPhotos({});
    setActiveTab("hoy");
    try {
      await window.storage.set("bisagra-onboarded", "true", false);
    } catch (e) {}
  }

  async function snoozeBackup() {
    const until = toDateStr(addDays(todayStr, 7));
    setBackupInfo((b) => ({ ...b, snooze: until }));
    try {
      await window.storage.set("bisagra-backupSnooze", until, false);
    } catch (e) {}
  }

  function showToast(msg) {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  }

  async function fetchAllPhotosFresh() {
    const list = await window.storage.list("photo:", false);
    const keys = list?.keys || [];
    const results = await Promise.all(
      keys.map(async (k) => {
        try {
          const r = await window.storage.get(k, false);
          return [k.replace("photo:", ""), r?.value];
        } catch (e) {
          return null;
        }
      })
    );
    const obj = {};
    results.forEach((r) => {
      if (r && r[1]) obj[r[0]] = r[1];
    });
    return obj;
  }

  async function loadAllPhotos() {
    setPhotosLoading(true);
    try {
      const obj = await fetchAllPhotosFresh();
      setPhotos((prev) => ({ ...prev, ...obj }));
    } catch (e) {}
    setPhotosLoading(false);
    setPhotosLoaded(true);
  }

  async function onPhotoSelected(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (demoRef.current) {
      setPhotoError("En el ejemplo no se guardan fotos. Pulsa «Empezar con mis datos» para usar la app de verdad.");
      e.target.value = "";
      return;
    }
    setPhotoError("");
    setPhotoUploading(true);
    try {
      const dataUrl = await compressImage(file);
      await window.storage.set(`photo:${todayStr}`, dataUrl, false);
      setPhotos((prev) => ({ ...prev, [todayStr]: dataUrl }));
    } catch (err) {
      setPhotoError("No se ha podido guardar la foto. Inténtalo de nuevo.");
    }
    setPhotoUploading(false);
    e.target.value = "";
  }

  async function deletePhoto(date) {
    if (demoRef.current) return;
    try {
      await window.storage.delete(`photo:${date}`, false);
    } catch (e) {}
    setPhotos((prev) => {
      const next = { ...prev };
      delete next[date];
      return next;
    });
    setLightbox(null);
  }

  async function persist(key, value, setter) {
    setter(value);
    if (demoRef.current) return; // en el ejemplo no se guarda nada
    setSaveState("saving");
    try {
      await window.storage.set(key, JSON.stringify(value), false);
      setSaveState("saved");
      setTimeout(() => setSaveState("idle"), 1200);
    } catch (e) {
      setSaveState("idle");
    }
  }

  function saveProfile(next) {
    persist("bisagra-profile", next, setProfile);
  }
  function saveExercises(next) {
    persist("bisagra-exercises", next, setExercises);
  }
  function saveEntries(next) {
    persist("bisagra-entries", next, setEntries);
  }

  function addExercise() {
    const name = newExercise.trim();
    if (!name) return;
    saveExercises([...exercises, { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), name }]);
    setNewExercise("");
  }
  function addSuggestedExercise(name) {
    if (exercises.some((e) => e.name === name)) return;
    saveExercises([...exercises, { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), name }]);
  }
  function addGuideExercise(ex) {
    if (exercises.some((e) => e.guideId === ex.id)) return;
    saveExercises([
      ...exercises,
      { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), name: `${ex.name} · ${ex.short}`, guideId: ex.id },
    ]);
    showToast("Añadido a tu rutina");
  }

  function printReport() {
    const rows = Object.keys(entries).sort().reverse().slice(0, 30);
    const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Informe de seguimiento · Bisagra</title>
<style>body{font-family:system-ui,Arial,sans-serif;color:#111111;margin:32px;max-width:820px}h1{font-size:22px;margin:0 0 4px}h2{font-size:15px;margin:22px 0 8px}
table{border-collapse:collapse;width:100%;font-size:12px}th,td{border:1px solid #DADBDD;padding:5px 7px;text-align:left;vertical-align:top}th{background:#E8EAEC}
p,li{font-size:13px}.muted{color:#595C60;font-size:12px}</style></head><body>
<h1>Informe de seguimiento de rodilla</h1><p class="muted">Generado con Bisagra el ${escapeHtml(todayStr)}</p>
<h2>Datos</h2><ul>
<li>Lesión: ${escapeHtml(injuryLabel)}</li>
<li>Fase: ${profile.phase === "prehab" ? "antes de la cirugía" : "después de la cirugía"} · ${escapeHtml(stage.label)}</li>
<li>Fecha de la lesión: ${escapeHtml(profile.injuryDate || "—")}${profile.surgeryDate ? " · Fecha de cirugía: " + escapeHtml(profile.surgeryDate) : ""}</li>
<li>Flexión máxima permitida: ${escapeHtml(profile.maxFlexion)}°</li></ul>
<h2>Últimos registros</h2>
<table><tr><th>Fecha</th><th>Flexión</th><th>Dolor</th><th>Hinchazón</th><th>Ejercicios</th><th>Notas</th></tr>
${rows.map((d) => { const e = entries[d]; return `<tr><td>${escapeHtml(d)}</td><td>${escapeHtml(e.flexion !== "" && e.flexion != null ? e.flexion + "°" : "—")}</td><td>${escapeHtml(e.pain ?? "—")}/10</td><td>${escapeHtml(e.swelling || "—")}</td><td>${(e.exercisesDone || []).length}/${exercises.length}</td><td>${escapeHtml(e.notes || "")}</td></tr>`; }).join("") || '<tr><td colspan="6">Sin registros</td></tr>'}</table>
<h2>Rutina actual</h2><ul>${exercises.map((e) => `<li>${escapeHtml(e.name)}</li>`).join("") || "<li>Sin ejercicios</li>"}</ul>
<p class="muted">Informe de seguimiento personal, no es un documento clínico.</p></body></html>`;
    const w = window.open("", "_blank");
    if (!w) {
      showToast("Permite las ventanas emergentes para imprimir");
      return;
    }
    w.document.write(html);
    w.document.close();
    w.focus();
    setTimeout(() => w.print(), 300);
  }

  function removeExercise(id) {
    saveExercises(exercises.filter((e) => e.id !== id));
    setDraft((d) => ({ ...d, exercisesDone: d.exercisesDone.filter((x) => x !== id) }));
  }
  function toggleExerciseDone(id) {
    setDraft((d) => ({
      ...d,
      exercisesDone: d.exercisesDone.includes(id)
        ? d.exercisesDone.filter((x) => x !== id)
        : [...d.exercisesDone, id],
    }));
  }
  function adjustFlexion(delta) {
    setDraft((d) => {
      const current = d.flexion === "" ? 0 : Number(d.flexion);
      const next = Math.max(0, Math.min(160, current + delta));
      return { ...d, flexion: String(next) };
    });
  }
  function saveTodayEntry() {
    const flexionNum = draft.flexion === "" ? null : Number(draft.flexion);
    const isNewDay = !entries[todayStr];
    const newEntries = {
      ...entries,
      [todayStr]: {
        flexion: flexionNum,
        pain: draft.pain,
        swelling: draft.swelling,
        exercisesDone: draft.exercisesDone,
        notes: draft.notes,
        loggedAt: new Date().toISOString(),
      },
    };
    const prevMax = Object.entries(entries)
      .filter(([d]) => d !== todayStr)
      .reduce((m, [, v]) => (typeof v.flexion === "number" && v.flexion > m ? v.flexion : m), 0);
    const newStreak = computeStreakFrom(newEntries);

    saveEntries(newEntries);

    if (flexionNum !== null && prevMax > 0 && flexionNum > prevMax) {
      showToast(`🎉 Nuevo récord de flexión: ${flexionNum}°`);
    } else if (isNewDay && STREAK_MILESTONES.includes(newStreak)) {
      showToast(`🔥 ${newStreak} días seguidos registrando`);
    }
  }

  const streak = useMemo(() => computeStreakFrom(entries), [entries]);

  const dayCount = useMemo(() => {
    const ref = profile.phase === "postop" && profile.surgeryDate ? profile.surgeryDate : profile.injuryDate;
    return daysBetween(ref, todayStr);
  }, [profile]);

  const chartData = useMemo(() => {
    return Object.entries(entries)
      .sort(([a], [b]) => (a < b ? -1 : 1))
      .slice(-14)
      .map(([date, v]) => ({
        date: date.slice(5).replace("-", "/"),
        flexion: v.flexion ?? null,
        pain: v.pain ?? null,
      }));
  }, [entries]);

  const weeklySummary = useMemo(() => {
    const allSorted = Object.entries(entries).sort(([a], [b]) => (a < b ? -1 : 1));
    const withPain = allSorted.filter(([, v]) => typeof v.pain === "number");
    if (withPain.length < 4) return null;

    const last7 = allSorted.filter(([date]) => daysBetween(date, todayStr) <= 6);
    const prev7 = allSorted.filter(([date]) => {
      const d = daysBetween(date, todayStr);
      return d >= 7 && d <= 13;
    });
    const avg = (arr, key) => {
      const vals = arr.map(([, v]) => v[key]).filter((x) => typeof x === "number");
      if (!vals.length) return null;
      return vals.reduce((a, b) => a + b, 0) / vals.length;
    };
    const withFlexion = allSorted.filter(([, v]) => typeof v.flexion === "number");
    const flexionNow = withFlexion.length ? withFlexion[withFlexion.length - 1][1].flexion : null;
    const flexionBaseline = withFlexion.length ? withFlexion[0][1].flexion : null;
    const flexionGain = flexionNow !== null && flexionBaseline !== null ? flexionNow - flexionBaseline : null;

    return {
      painThis: avg(last7, "pain"),
      painPrev: avg(prev7, "pain"),
      daysLogged: last7.length,
      flexionGain,
      flexionNow,
    };
  }, [entries]);

  function buildReport() {
    const lines = [];
    lines.push("Resumen de recuperación — Bisagra");
    lines.push(`Fase: ${profile.phase === "postop" ? "Post-operatorio" : "Prehabilitación"} · Día ${dayCount}`);
    lines.push(`Rango de flexión permitido actual: ${profile.maxFlexion}°`);
    lines.push(`Racha de registros: ${streak} días`);
    lines.push("");
    lines.push("Últimos registros:");
    const recent = Object.entries(entries)
      .sort(([a], [b]) => (a < b ? 1 : -1))
      .slice(0, 10);
    if (recent.length === 0) lines.push("(sin registros aún)");
    recent.forEach(([date, v]) => {
      lines.push(`${date}: flexión ${v.flexion ?? "—"}°, dolor ${v.pain}/10, hinchazón ${v.swelling}${v.notes ? " — " + v.notes : ""}`);
    });
    if (exercises.length) {
      lines.push("");
      lines.push("Rutina actual:");
      exercises.forEach((ex) => lines.push(`- ${ex.name}`));
    }
    return lines.join("\n");
  }

  async function shareReport() {
    const text = buildReport();
    if (navigator.share) {
      try {
        await navigator.share({ title: "Resumen de recuperación - Bisagra", text });
        return;
      } catch (e) {}
    }
    try {
      await navigator.clipboard.writeText(text);
      setShareState("copied");
      setTimeout(() => setShareState("idle"), 1500);
    } catch (e) {}
  }

  async function exportData() {
    if (demoRef.current) {
      showToast("Esto es un ejemplo: no hay datos tuyos que exportar");
      return;
    }
    setExportState("preparing");
    try {
      const photosObj = await fetchAllPhotosFresh();
      const payload = {
        version: 1,
        exportedAt: new Date().toISOString(),
        profile,
        exercises,
        entries,
        photos: photosObj,
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `bisagra-backup-${todayStr}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setBackupInfo((b) => ({ ...b, last: todayStr }));
      try {
        await window.storage.set("bisagra-lastBackup", todayStr, false);
      } catch (e) {}
    } catch (e) {}
    setExportState("idle");
  }

  function onImportFileSelected(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target.result);
        if (!data || typeof data !== "object") throw new Error("formato inválido");
        setImportPreview({ data });
        setImportState("idle");
      } catch (err) {
        setImportState("error");
      }
    };
    reader.onerror = () => setImportState("error");
    reader.readAsText(file);
    e.target.value = "";
  }

  async function confirmImport() {
    const data = importPreview?.data;
    if (!data) return;
    if (demoRef.current) {
      setImportPreview(null);
      showToast("Sal del ejemplo antes de restaurar una copia");
      return;
    }
    setImportState("importing");
    try {
      if (data.profile) await persist("bisagra-profile", { ...DEFAULT_PROFILE, ...data.profile }, setProfile);
      if (data.exercises) await persist("bisagra-exercises", data.exercises, setExercises);
      if (data.entries) await persist("bisagra-entries", data.entries, setEntries);
      if (data.photos) {
        for (const [date, val] of Object.entries(data.photos)) {
          try {
            await window.storage.set(`photo:${date}`, val, false);
          } catch (e) {}
        }
        setPhotos(data.photos);
        setPhotosLoaded(true);
      }
      setImportState("done");
    } catch (e) {
      setImportState("error");
    }
    setImportPreview(null);
    setTimeout(() => setImportState("idle"), 2500);
  }

  const displayedFlexion = todayEntry?.flexion ?? null;
  const gaugeValue = displayedFlexion ?? 0;
  const overLimit = displayedFlexion !== null && displayedFlexion > profile.maxFlexion;

  const trackPath = describeArc(100, 95, 78, -90, 90);
  const allowedPath = describeArc(100, 95, 78, -90, valueToAngle(profile.maxFlexion));
  const marker = displayedFlexion !== null ? polarToCartesian(100, 95, 78, valueToAngle(gaugeValue)) : null;
  const quoteOfDay = pickDaily(ALL_QUOTES, todayStr);
  const athlete = pickDaily(ATHLETES, todayStr, 3, storyShift);
  const tipOfDay = pickDaily(TIPS, todayStr, 5);
  const suggestedStage = autoStage(profile.phase, profile.surgeryDate, todayStr);
  const stageKey = profile.rehabStage || suggestedStage;
  const stage = stageByKey(stageKey);
  const stageIdx = STAGES.findIndex((x) => x.key === stageKey);
  const weeksPost = profile.phase === "postop" ? weeksSince(profile.surgeryDate, todayStr) : null;
  const daysToSurgery = profile.phase === "prehab" && profile.surgeryDate ? Math.max(0, daysBetween(todayStr, profile.surgeryDate)) : null;
  const injuryLabel = (INJURY_TYPES.find((t) => t.key === profile.injuryType) || {}).label || "";

  const heatCells = Array.from({ length: 35 }, (_, i) => {
    const d = toDateStr(addDays(todayStr, i - 34));
    const e = entries[d];
    const done = e && exercises.length > 0 && (e.exercisesDone || []).length >= exercises.length;
    return { d, logged: !!e, done: !!done, today: d === todayStr };
  });
  const loggedDates = Object.keys(entries).sort();
  let bestRun = 0;
  {
    let run = 0;
    let prev = null;
    loggedDates.forEach((d) => {
      run = prev && daysBetween(prev, d) === 1 ? run + 1 : 1;
      if (run > bestRun) bestRun = run;
      prev = d;
    });
  }
  const flexVals = loggedDates.map((d) => Number(entries[d].flexion)).filter((n) => Number.isFinite(n) && entries[loggedDates[0]] !== undefined);
  const flexGain = flexVals.length > 1 ? Math.max(...flexVals) - flexVals[0] : 0;
  const fullRoutineDay = exercises.length >= 3 && loggedDates.some((d) => (entries[d].exercisesDone || []).length >= exercises.length);
  const achievements = [
    { key: "first", label: "Primer registro", done: loggedDates.length >= 1 },
    { key: "s7", label: "7 días seguidos", done: bestRun >= 7 },
    { key: "s30", label: "30 días seguidos", done: bestRun >= 30 },
    { key: "r30", label: "30 registros", done: loggedDates.length >= 30 },
    { key: "r100", label: "100 registros", done: loggedDates.length >= 100 },
    { key: "g10", label: "+10° de flexión", done: flexGain >= 10 },
    { key: "g30", label: "+30° de flexión", done: flexGain >= 30 },
    { key: "full", label: "Rutina completa", done: fullRoutineDay },
  ];

  const tabIndex = TABS.findIndex((t) => t.key === activeTab);
  const sortedPhotoDates = Object.keys(photos).sort((a, b) => (a < b ? 1 : -1));
  const ascPhotoDates = [...sortedPhotoDates].reverse();
  const suggestions = (SUGGESTED_EXERCISES[profile.injuryType] || []).filter((name) => !exercises.some((e) => e.name === name));

  if (!loaded) {
    return (
      <div style={{ background: C.paper, minHeight: "100vh" }} className="flex flex-col items-center justify-center font-body">
        <style>{FONTS}</style>
        <div
          className="pulse-glow rounded-3xl flex items-center justify-center mb-4"
          style={{ width: 56, height: 56, background: C.primaryLight }}
        >
          <Activity size={26} color={C.primaryDeep} />
        </div>
        <p className="font-display font-bold text-sm" style={{ color: C.primaryDeep }}>Bisagra</p>
        <p className="text-xs mt-1" style={{ color: C.inkSoft }}>Cargando tus datos…</p>
      </div>
    );
  }

  return (
    <div style={{ background: C.paper, minHeight: "100vh", color: C.ink }} className="font-body">
      <style>{FONTS}</style>

      <div className="desk-shell max-w-md mx-auto px-4 pt-8 pb-28">
        <aside className="desk-aside">
          <div className="flex items-center gap-3 mb-8">
            <BrandMark size={44} />
            <div>
              <p className="font-display font-extrabold text-xl leading-tight" style={{ color: C.ink }}>Bisagra</p>
              <p className="text-xs mt-0.5" style={{ color: C.inkSoft }}>cada grado cuenta</p>
            </div>
          </div>
          <nav className="flex flex-col gap-1" aria-label="Secciones">
            {TABS.map((t) => {
              const Icon = t.icon;
              const active = activeTab === t.key;
              return (
                <button
                  key={t.key}
                  onClick={() => setActiveTab(t.key)}
                  aria-current={active ? "page" : undefined}
                  className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-left transition-colors duration-200"
                  style={active ? { background: C.primaryLight, color: C.primaryDeep } : { background: "transparent", color: C.inkSoft }}
                >
                  <Icon size={18} />
                  {t.label}
                </button>
              );
            })}
          </nav>
        </aside>
        <div className="desk-main">
        {demo && <DemoBanner C={C} onExit={exitDemo} />}
        <InAppBanner C={C} />
        {activeTab === "hoy" && !demo && !showOnboarding && <IosInstallTip C={C} />}
        {activeTab === "hoy" && !demo && !showOnboarding && Object.keys(entries).length >= 7 && (!backupInfo.last || daysBetween(backupInfo.last, todayStr) >= 14) && (!backupInfo.snooze || todayStr > backupInfo.snooze) && (
          <BackupReminder C={C} onExport={exportData} onSnooze={snoozeBackup} busy={exportState === "preparing"} />
        )}
        {/* ---------- Header ---------- */}
        <div className="flex items-start justify-between mb-1">
          <div className="desk-hide">
            <h1 className="font-display font-extrabold text-3xl" style={{ color: C.ink }}>Bisagra</h1>
            <p className="text-sm mt-0.5" style={{ color: C.inkSoft }}>cada grado cuenta</p>
          </div>
          <h2 className="desk-only font-display font-extrabold text-3xl" style={{ color: C.ink }}>{TABS[tabIndex].label}</h2>
          <div
            className="flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-medium"
            style={{ background: C.primaryLight, color: C.primaryDeep }}
          >
            <Flame size={15} />
            {streak} {streak === 1 ? "día" : "días"}
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-sm mt-4" style={{ color: C.inkSoft }}>
          <CalendarDays size={15} />
          <span>
            Día {dayCount} {profile.phase === "postop" ? "post-operatorio" : "de prehabilitación"}
          </span>
        </div>

        {profile.phase === "prehab" && profile.surgeryDate && daysBetween(todayStr, profile.surgeryDate) > 0 && (
          <div className="flex items-center gap-1.5 text-xs mt-1.5 font-medium" style={{ color: C.primaryDeep }}>
            <span style={{ width: 4, height: 4, borderRadius: 4, background: C.primaryDeep }} />
            <span>Faltan {daysBetween(todayStr, profile.surgeryDate)} días para tu cirugía</span>
          </div>
        )}

        <div className="flex gap-2 mt-3">
          {[
            { key: "prehab", label: "Prehabilitación" },
            { key: "postop", label: "Post-operatorio" },
          ].map((p) => (
            <button
              key={p.key}
              onClick={() => saveProfile({ ...profile, phase: p.key, rehabStage: "" })}
              className="text-xs font-medium px-3 py-1.5 rounded-full border transition-colors duration-200"
              style={
                profile.phase === p.key
                  ? { background: C.ink, color: C.paper, borderColor: C.ink }
                  : { background: "transparent", color: C.inkSoft, borderColor: C.border }
              }
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* ---------- Tab content ---------- */}
        <div key={activeTab} className="tab-panel mt-5">
          {activeTab === "hoy" && (
            <>
            <Hero day={`Día ${dayCount}`} stageLabel={stage.short || stage.label} />
              <div className="desk-cols">
              <div>
              <div className="rounded-3xl p-5 mb-4" style={{ background: C.primaryLight, border: `1px solid ${C.border}` }}>
                <div className="flex items-start gap-2">
                  <Quote size={16} color={C.primaryDeep} className="mt-0.5 shrink-0" />
                  <p className="text-sm font-medium italic" style={{ color: C.primaryDeep }}>{quoteOfDay}</p>
                </div>
                <div className="pt-3 mt-3" style={{ borderTop: "1px solid rgba(46,109,168,0.18)" }}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-1.5">
                      <Trophy size={13} color={C.primaryDeep} />
                      <span className="label-caps text-[10px]" style={{ color: C.primaryDeep }}>Historia de superación</span>
                    </div>
                    <button
                      onClick={() => setStoryShift((v) => v + 1)}
                      className="flex items-center gap-1 text-[11px] font-semibold"
                      style={{ color: C.primaryDeep }}
                      aria-label="Ver otra historia"
                    >
                      <RefreshCw size={12} /> Otra
                    </button>
                  </div>
                  <p className="text-sm font-bold" style={{ color: C.ink }}>
                    {athlete.name} <span className="font-normal text-xs" style={{ color: C.inkSoft }}>· {athlete.sport}</span>
                  </p>
                  <p className="text-[11px] mb-1" style={{ color: C.inkSoft }}>{athlete.injury} · Vuelta: {athlete.back}</p>
                  <p className="text-xs" style={{ color: C.ink }}>{athlete.text}</p>
                  <p className="text-[10px] mt-2" style={{ color: C.inkSoft }}>Cada recuperación es distinta: no es una promesa de plazos.</p>
                </div>
              </div>

              <div className="rounded-3xl p-5 mb-4" style={{ background: C.card, border: `1px solid ${C.border}`, boxShadow: "0 1px 2px rgba(31,58,92,0.04), 0 6px 16px rgba(31,58,92,0.05)" }}>
                <div className="flex items-center justify-between mb-3">
                  <h2 className="font-display font-bold text-lg">Tu camino</h2>
                  <span className="text-xs font-semibold" style={{ color: C.primaryDeep }}>{stage.label}</span>
                </div>
                <div className="flex items-center gap-1 mb-1.5">
                  {STAGES.map((st, i) => (
                    <div key={st.key} className="flex-1 h-2 rounded-full" style={{ background: i <= stageIdx ? C.primaryDeep : C.track, opacity: i < stageIdx ? 0.5 : 1 }} />
                  ))}
                </div>
                <div className="flex justify-between text-[10px] mb-3">
                  {STAGES.map((st) => (
                    <span key={st.key} style={{ color: st.key === stageKey ? C.primaryDeep : C.inkSoft, fontWeight: st.key === stageKey ? 700 : 400 }}>{st.short}</span>
                  ))}
                </div>
                <p className="text-xs mb-3" style={{ color: C.inkSoft }}>
                  {stage.goal}
                  {weeksPost != null ? ` Llevas ${weeksPost} semanas desde la cirugía.` : ""}
                </p>
                <button
                  onClick={() => { setRuView("guia"); setActiveTab("rutina"); }}
                  className="w-full rounded-xl py-2.5 text-sm font-semibold flex items-center justify-center gap-1.5"
                  style={{ background: C.primaryLight, color: C.primaryDeep }}
                >
                  Ver ejercicios de esta etapa <ChevronRight size={15} />
                </button>
              </div>

              <div className="rounded-3xl p-5 mb-4" style={{ background: C.card, border: `1px solid ${C.border}`, boxShadow: "0 1px 2px rgba(31,58,92,0.04), 0 6px 16px rgba(31,58,92,0.05)" }}>
                <p className="label-caps text-[10px] mb-1.5 flex items-center gap-1.5" style={{ color: C.primaryDeep }}>
                  <Sparkles size={12} /> Consejo del día
                </p>
                <p className="text-sm" style={{ color: C.ink }}>{tipOfDay}</p>
              </div>

              <div className="rounded-3xl p-5" style={{ background: C.card, border: `1px solid ${C.border}`, boxShadow: "0 1px 2px rgba(31,58,92,0.04), 0 6px 16px rgba(31,58,92,0.05)" }}>
                <svg viewBox="0 0 200 130" className="w-full">
                  <path d={trackPath} fill="none" stroke={C.track} strokeWidth="14" strokeLinecap="round" />
                  <path d={allowedPath} fill="none" stroke={C.allowedZone} strokeWidth="14" strokeLinecap="round" />
                  {marker && (
                    <>
                      <line
                        x1="100" y1="95"
                        x2={polarToCartesian(100, 95, 78, valueToAngle(gaugeValue)).x}
                        y2={polarToCartesian(100, 95, 78, valueToAngle(gaugeValue)).y}
                        stroke={overLimit ? C.alert : C.primaryDeep}
                        strokeWidth="2.5"
                      />
                      <circle cx={marker.x} cy={marker.y} r="7" fill={overLimit ? C.alert : C.primaryDeep} stroke={C.card} strokeWidth="2" />
                    </>
                  )}
                  {[35, 70, 105].map((tick) => {
                    const p = polarToCartesian(100, 95, 86, valueToAngle(tick));
                    return <circle key={tick} cx={p.x} cy={p.y} r="1.6" fill={C.inkSoft} opacity="0.5" />;
                  })}
                  <circle cx="100" cy="95" r="4" fill={C.ink} />
                  <text x="22" y="118" fontSize="10" fill={C.inkSoft} fontFamily="Barlow, sans-serif">0°</text>
                  <text x="168" y="118" fontSize="10" fill={C.inkSoft} fontFamily="Barlow, sans-serif" textAnchor="end">{GAUGE_MAX}°</text>
                </svg>

                <div className="flex items-end justify-between mt-1">
                  <div>
                    <div className="font-display font-extrabold text-4xl" style={{ color: overLimit ? C.alert : C.ink }}>
                      {displayedFlexion !== null ? `${displayedFlexion}°` : "—"}
                    </div>
                    <p className="label-caps text-[10px] mt-1" style={{ color: C.inkSoft }}>
                      {displayedFlexion !== null ? "Flexión de hoy" : "Sin registrar hoy"}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="font-display font-extrabold text-xl" style={{ color: C.primaryDeep }}>{profile.maxFlexion}°</div>
                    <p className="label-caps text-[10px] mt-1" style={{ color: C.inkSoft }}>Rango permitido</p>
                  </div>
                </div>
                {overLimit && (
                  <div className="flex items-center gap-1.5 mt-3 text-xs rounded-lg px-3 py-2" style={{ background: C.alertLight, color: C.alert }}>
                    <Info size={13} />
                    Has superado el rango permitido de hoy. Coméntalo con tu fisioterapeuta antes de repetirlo.
                  </div>
                )}
              </div>
              </div>

              <div>
              <div className="rounded-3xl mt-4 p-5" style={{ background: C.card, border: `1px solid ${C.border}`, boxShadow: "0 1px 2px rgba(31,58,92,0.04), 0 6px 16px rgba(31,58,92,0.05)" }}>
                <h2 className="font-display font-bold text-lg mb-3 flex items-center gap-2">
                  <Activity size={17} color={C.primaryDeep} /> Registro de hoy
                </h2>

                <label className="label-caps text-[10px] block mb-1" style={{ color: C.inkSoft }}>Flexión lograda (grados)</label>
                <div className="flex items-center gap-2 mb-4">
                  <button
                    onClick={() => adjustFlexion(-1)}
                    className="flex items-center justify-center rounded-xl shrink-0"
                    style={{ width: 40, height: 40, background: C.paper, border: `1px solid ${C.border}` }}
                  >
                    <Minus size={16} color={C.inkSoft} />
                  </button>
                  <input
                    type="number"
                    value={draft.flexion}
                    onChange={(e) => setDraft((d) => ({ ...d, flexion: e.target.value }))}
                    placeholder={`ej. ${profile.maxFlexion}`}
                    className="flex-1 min-w-0 rounded-xl px-3 py-2 text-sm font-display font-bold text-center outline-none"
                    style={{ border: `1px solid ${C.border}`, background: C.paper, boxSizing: "border-box" }}
                  />
                  <button
                    onClick={() => adjustFlexion(1)}
                    className="flex items-center justify-center rounded-xl shrink-0"
                    style={{ width: 40, height: 40, background: C.paper, border: `1px solid ${C.border}` }}
                  >
                    <Plus size={16} color={C.inkSoft} />
                  </button>
                </div>

                <label className="label-caps text-[10px] block mb-1" style={{ color: C.inkSoft }}>
                  Dolor <span className="font-display font-bold normal-case tracking-normal" style={{ color: C.ink }}>{draft.pain}/10</span>
                </label>
                <input
                  type="range" min="0" max="10"
                  value={draft.pain}
                  onChange={(e) => setDraft((d) => ({ ...d, pain: Number(e.target.value) }))}
                  className="w-full mb-4"
                />

                <label className="label-caps text-[10px] block mb-1.5" style={{ color: C.inkSoft }}>Hinchazón</label>
                <div className="flex gap-2 mb-4 flex-wrap">
                  {["Ninguna", "Leve", "Moderada", "Severa"].map((s) => (
                    <button
                      key={s}
                      onClick={() => setDraft((d) => ({ ...d, swelling: s }))}
                      className="text-xs font-medium px-3 py-1.5 rounded-full border transition-colors duration-200"
                      style={
                        draft.swelling === s
                          ? { background: C.primaryLight, color: C.primaryDeep, borderColor: C.primaryLight }
                          : { background: "transparent", color: C.inkSoft, borderColor: C.border }
                      }
                    >
                      {s}
                    </button>
                  ))}
                </div>

                {exercises.length > 0 && (
                  <>
                    <label className="label-caps text-[10px] block mb-1.5" style={{ color: C.inkSoft }}>Ejercicios completados</label>
                    <div className="flex flex-col gap-1.5 mb-4">
                      {exercises.map((ex) => {
                        const done = draft.exercisesDone.includes(ex.id);
                        return (
                          <button
                            key={ex.id}
                            onClick={() => toggleExerciseDone(ex.id)}
                            className="flex items-center gap-2 text-sm rounded-xl px-3 py-2 text-left transition-colors duration-200"
                            style={{ background: done ? C.primaryLight : C.paper, border: `1px solid ${done ? C.primaryLight : C.border}` }}
                          >
                            <span
                              className="flex items-center justify-center rounded-full transition-colors duration-200"
                              style={{ width: 18, height: 18, background: done ? C.primary : "transparent", border: `1.5px solid ${done ? C.primary : C.border}` }}
                            >
                              {done && <Check size={12} color="#fff" />}
                            </span>
                            <span style={{ color: done ? C.primaryDeep : C.ink }}>{ex.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}

                <label className="label-caps text-[10px] block mb-1" style={{ color: C.inkSoft }}>Notas</label>
                <textarea
                  value={draft.notes}
                  onChange={(e) => setDraft((d) => ({ ...d, notes: e.target.value }))}
                  placeholder="Cómo te has sentido hoy, algo que hayas notado, etc."
                  rows={2}
                  className="w-full rounded-xl px-3 py-2 text-sm mb-4 outline-none resize-none"
                  style={{ border: `1px solid ${C.border}`, background: C.paper, boxSizing: "border-box" }}
                />

                <button
                  onClick={saveTodayEntry}
                  className="w-full rounded-xl py-2.5 text-sm font-semibold transition-opacity duration-200"
                  style={{ background: C.volt, color: C.ink }}
                >
                  {saveState === "saving" ? "Guardando…" : saveState === "saved" ? "Guardado ✓" : "Guardar registro de hoy"}
                </button>
              </div>
              </div>
            </div>
            </>
          )}

          {activeTab === "fotos" && (
            <div className="desk-cols">
              <div>
              <div className="rounded-3xl p-5" style={{ background: C.card, border: `1px solid ${C.border}`, boxShadow: "0 1px 2px rgba(31,58,92,0.04), 0 6px 16px rgba(31,58,92,0.05)" }}>
                <h2 className="font-display font-bold text-lg mb-3 flex items-center gap-2">
                  <Camera size={17} color={C.primaryDeep} /> Foto de hoy
                </h2>
                {photos[todayStr] ? (
                  <div className="relative">
                    <img
                      src={photos[todayStr]}
                      alt={`Foto ${todayStr}`}
                      onClick={() => setLightbox({ date: todayStr, src: photos[todayStr] })}
                      className="w-full rounded-2xl object-cover cursor-pointer"
                      style={{ maxHeight: 260 }}
                    />
                    <label
                      className="absolute bottom-3 right-3 text-xs font-semibold px-3 py-1.5 rounded-full cursor-pointer"
                      style={{ background: C.card, color: C.primaryDeep, border: `1px solid ${C.border}` }}
                    >
                      {photoUploading ? "Subiendo…" : "Cambiar"}
                      <input type="file" accept="image/*" className="hidden" onChange={onPhotoSelected} disabled={photoUploading} />
                    </label>
                  </div>
                ) : (
                  <label
                    className="flex flex-col items-center justify-center gap-2 rounded-2xl py-10 cursor-pointer"
                    style={{ border: `2px dashed ${C.border}`, color: C.inkSoft }}
                  >
                    <Camera size={26} />
                    <span className="text-sm font-medium">{photoUploading ? "Subiendo…" : "Toca para subir una foto"}</span>
                    <input type="file" accept="image/*" className="hidden" onChange={onPhotoSelected} disabled={photoUploading} />
                  </label>
                )}
                {photoError && <p className="text-xs mt-2" style={{ color: C.alert }}>{photoError}</p>}
              </div>

              {ascPhotoDates.length >= 2 && (
                <div className="rounded-3xl mt-4 p-5" style={{ background: C.card, border: `1px solid ${C.border}`, boxShadow: "0 1px 2px rgba(31,58,92,0.04), 0 6px 16px rgba(31,58,92,0.05)" }}>
                  <h2 className="font-display font-bold text-lg mb-3 flex items-center gap-2">
                    <TrendingUp size={17} color={C.primaryDeep} /> Comparar evolución
                  </h2>
                  <div className="flex gap-2 mb-3">
                    <select
                      value={compareBefore || ""}
                      onChange={(e) => setCompareBefore(e.target.value)}
                      className="flex-1 rounded-xl px-2 py-2 text-xs outline-none"
                      style={{ border: `1px solid ${C.border}` }}
                    >
                      {ascPhotoDates.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                    <select
                      value={compareAfter || ""}
                      onChange={(e) => setCompareAfter(e.target.value)}
                      className="flex-1 rounded-xl px-2 py-2 text-xs outline-none"
                      style={{ border: `1px solid ${C.border}` }}
                    >
                      {ascPhotoDates.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>
                  {compareBefore && compareAfter && photos[compareBefore] && photos[compareAfter] && (
                    <div className="relative rounded-2xl overflow-hidden select-none" style={{ aspectRatio: "1 / 1" }}>
                      <img src={photos[compareAfter]} alt="después" className="absolute inset-0 w-full h-full object-cover" />
                      <img
                        src={photos[compareBefore]}
                        alt="antes"
                        className="absolute inset-0 w-full h-full object-cover"
                        style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                      />
                      <div className="absolute top-0 bottom-0" style={{ left: `${sliderPos}%`, width: 2, background: "#fff", transform: "translateX(-1px)" }} />
                      <div
                        className="absolute rounded-full flex items-center justify-center text-xs font-bold"
                        style={{ left: `${sliderPos}%`, top: "50%", width: 30, height: 30, background: "#fff", color: C.primaryDeep, transform: "translate(-50%, -50%)", boxShadow: "0 2px 6px rgba(0,0,0,0.3)" }}
                      >
                        ↔
                      </div>
                      <input
                        type="range" min="0" max="100" value={sliderPos}
                        onChange={(e) => setSliderPos(Number(e.target.value))}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
                        style={{ margin: 0 }}
                      />
                      <span className="absolute top-2 left-2 text-[9px] font-semibold px-2 py-0.5 rounded-full" style={{ background: "rgba(31,58,92,0.65)", color: "#fff" }}>{compareBefore}</span>
                      <span className="absolute top-2 right-2 text-[9px] font-semibold px-2 py-0.5 rounded-full" style={{ background: "rgba(31,58,92,0.65)", color: "#fff" }}>{compareAfter}</span>
                    </div>
                  )}
                </div>
              )}
              </div>

              <div>
              <div className="rounded-3xl mt-4 p-5" style={{ background: C.card, border: `1px solid ${C.border}`, boxShadow: "0 1px 2px rgba(31,58,92,0.04), 0 6px 16px rgba(31,58,92,0.05)" }}>
                <h2 className="font-display font-bold text-lg mb-3 flex items-center gap-2">
                  <CalendarDays size={17} color={C.primaryDeep} /> Historial
                </h2>
                {photosLoading ? (
                  <p className="text-sm" style={{ color: C.inkSoft }}>Cargando fotos…</p>
                ) : sortedPhotoDates.length === 0 ? (
                  <p className="text-sm italic" style={{ color: C.inkSoft }}>Todavía no has subido fotos.</p>
                ) : (
                  <div className="grid grid-cols-3 gap-2">
                    {sortedPhotoDates.map((date) => (
                      <button
                        key={date}
                        onClick={() => setLightbox({ date, src: photos[date] })}
                        className="relative rounded-xl overflow-hidden"
                        style={{ aspectRatio: "1 / 1" }}
                      >
                        <img src={photos[date]} alt={date} className="w-full h-full object-cover" />
                        <span
                          className="absolute bottom-0 left-0 right-0 text-[9px] font-semibold text-center py-0.5"
                          style={{ background: "rgba(31,58,92,0.65)", color: "#fff" }}
                        >
                          {date.slice(5)}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
              </div>
            </div>
          )}

          {activeTab === "progreso" && (
            <div className="desk-cols">
              <div>
              <div className="rounded-3xl p-5" style={{ background: C.card, border: `1px solid ${C.border}`, boxShadow: "0 1px 2px rgba(31,58,92,0.04), 0 6px 16px rgba(31,58,92,0.05)" }}>
                <h2 className="font-display font-bold text-lg mb-1 flex items-center gap-2">
                  <TrendingUp size={17} color={C.primaryDeep} /> Progreso
                </h2>
                {chartData.length > 1 ? (
                  <>
                    <p className="label-caps text-[10px] mb-3 mt-3" style={{ color: C.inkSoft }}>Flexión (°)</p>
                    <div style={{ height: 140 }}>
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData} margin={{ top: 5, right: 8, left: -20, bottom: 0 }}>
                          <CartesianGrid stroke={C.border} vertical={false} />
                          <XAxis dataKey="date" tick={{ fontSize: 10, fill: C.inkSoft }} axisLine={{ stroke: C.border }} tickLine={false} />
                          <YAxis tick={{ fontSize: 10, fill: C.inkSoft }} axisLine={false} tickLine={false} />
                          <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: `1px solid ${C.border}` }} />
                          <Line type="monotone" dataKey="flexion" stroke={C.primaryDeep} strokeWidth={2} dot={{ r: 3, fill: C.primaryDeep }} connectNulls />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                    <p className="label-caps text-[10px] mb-3 mt-4" style={{ color: C.inkSoft }}>Dolor (0–10)</p>
                    <div style={{ height: 120 }}>
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData} margin={{ top: 5, right: 8, left: -20, bottom: 0 }}>
                          <CartesianGrid stroke={C.border} vertical={false} />
                          <XAxis dataKey="date" tick={{ fontSize: 10, fill: C.inkSoft }} axisLine={{ stroke: C.border }} tickLine={false} />
                          <YAxis domain={[0, 10]} tick={{ fontSize: 10, fill: C.inkSoft }} axisLine={false} tickLine={false} />
                          <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: `1px solid ${C.border}` }} />
                          <Line type="monotone" dataKey="pain" stroke={C.primary} strokeWidth={2} dot={{ r: 3, fill: C.primary }} connectNulls />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </>
                ) : (
                  <p className="text-sm mt-3" style={{ color: C.inkSoft }}>
                    Todavía no hay datos suficientes. Registra unos días más desde la pestaña "Hoy" para ver tu evolución aquí.
                  </p>
                )}
              </div>

              <div className="rounded-3xl mt-4 p-5" style={{ background: C.card, border: `1px solid ${C.border}`, boxShadow: "0 1px 2px rgba(31,58,92,0.04), 0 6px 16px rgba(31,58,92,0.05)" }}>
                <h2 className="font-display font-bold text-lg mb-3 flex items-center gap-2">
                  <CalendarDays size={17} color={C.primaryDeep} /> Resumen semanal
                </h2>
                {weeklySummary ? (
                  <div className="flex flex-col gap-2.5">
                    <div className="flex items-center justify-between text-sm">
                      <span style={{ color: C.inkSoft }}>Días registrados (últimos 7)</span>
                      <span className="font-display font-bold" style={{ color: C.ink }}>{weeklySummary.daysLogged}/7</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span style={{ color: C.inkSoft }}>Dolor promedio esta semana</span>
                      <span className="font-display font-bold" style={{ color: C.ink }}>
                        {weeklySummary.painThis !== null ? weeklySummary.painThis.toFixed(1) : "—"}/10
                      </span>
                    </div>
                    {weeklySummary.painPrev !== null && weeklySummary.painThis !== null && (
                      <p className="text-xs" style={{ color: C.inkSoft }}>
                        {weeklySummary.painThis < weeklySummary.painPrev
                          ? `Bajó respecto a la semana anterior (${weeklySummary.painPrev.toFixed(1)}/10).`
                          : weeklySummary.painThis > weeklySummary.painPrev
                          ? `Subió respecto a la semana anterior (${weeklySummary.painPrev.toFixed(1)}/10).`
                          : "Se mantuvo igual que la semana anterior."}
                      </p>
                    )}
                    {weeklySummary.flexionGain !== null && (
                      <div className="flex items-center justify-between text-sm pt-2" style={{ borderTop: `1px solid ${C.border}` }}>
                        <span style={{ color: C.inkSoft }}>Flexión desde tu primer registro</span>
                        <span className="font-display font-bold" style={{ color: C.primaryDeep }}>
                          {weeklySummary.flexionGain > 0 ? "+" : ""}{weeklySummary.flexionGain}°
                        </span>
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-sm" style={{ color: C.inkSoft }}>
                    Registra al menos 4 días para desbloquear tu resumen semanal.
                  </p>
                )}
              </div>
              </div>

              <div>
              <div className="rounded-3xl mt-4 p-5" style={{ background: C.card, border: `1px solid ${C.border}`, boxShadow: "0 1px 2px rgba(31,58,92,0.04), 0 6px 16px rgba(31,58,92,0.05)" }}>
                <h2 className="font-display font-bold text-lg mb-3 flex items-center gap-2">
                  <CalendarDays size={17} color={C.primaryDeep} /> Historial de registros
                </h2>
                {Object.keys(entries).length === 0 ? (
                  <p className="text-sm italic" style={{ color: C.inkSoft }}>Todavía no tienes registros guardados.</p>
                ) : (
                  <div className="flex flex-col gap-2 overflow-y-auto pr-1" style={{ maxHeight: 320 }}>
                    {Object.entries(entries)
                      .sort(([a], [b]) => (a < b ? 1 : -1))
                      .map(([date, v]) => (
                        <div key={date} className="rounded-xl p-3" style={{ background: C.paper }}>
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-display font-bold text-sm" style={{ color: C.ink }}>{date}</span>
                            <span className="text-xs font-semibold" style={{ color: C.primaryDeep }}>
                              {v.flexion !== null && v.flexion !== undefined ? `${v.flexion}°` : "—"}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-xs" style={{ color: C.inkSoft }}>
                            <span>Dolor {v.pain}/10</span>
                            <span>·</span>
                            <span>{v.swelling}</span>
                          </div>
                          {v.notes && <p className="text-xs mt-1.5 italic" style={{ color: C.inkSoft }}>"{v.notes}"</p>}
                        </div>
                      ))}
                  </div>
                )}
              </div>

              <div className="rounded-3xl mt-4 p-5" style={{ background: C.card, border: `1px solid ${C.border}`, boxShadow: "0 1px 2px rgba(31,58,92,0.04), 0 6px 16px rgba(31,58,92,0.05)" }}>
                <h2 className="font-display font-bold text-lg mb-1 flex items-center gap-2">
                  <Share2 size={17} color={C.primaryDeep} /> Compartir con tu equipo médico
                </h2>
                <p className="text-xs mt-1" style={{ color: C.inkSoft }}>
                  Preparamos un resumen de tu evolución para que se lo envíes a tu traumatólogo o fisioterapeuta por el canal que uses habitualmente (correo electrónico, WhatsApp, portal del hospital).
                </p>
                <button
                  onClick={shareReport}
                  className="w-full mt-3 rounded-xl py-2.5 text-sm font-semibold flex items-center justify-center gap-2"
                  style={{ background: C.volt, color: C.ink }}
                >
                  <Share2 size={15} />
                  {shareState === "copied" ? "Copiado ✓" : "Compartir resumen"}
                </button>
                <button
                  onClick={printReport}
                  className="w-full mt-2 rounded-xl py-2.5 text-sm font-semibold flex items-center justify-center gap-2"
                  style={{ background: C.primaryLight, color: C.primaryDeep }}
                >
                  <Printer size={15} /> Imprimir informe (PDF)
                </button>
              </div>

              <div className="rounded-3xl mt-4 p-5" style={{ background: C.card, border: `1px solid ${C.border}`, boxShadow: "0 1px 2px rgba(31,58,92,0.04), 0 6px 16px rgba(31,58,92,0.05)" }}>
                <h2 className="font-display font-bold text-lg mb-1">Constancia</h2>
                <p className="text-xs mb-3" style={{ color: C.inkSoft }}>Últimas 5 semanas · {loggedDates.length} registros en total · mejor racha {bestRun} días</p>
                <div className="grid grid-cols-7 gap-1.5">
                  {heatCells.map((c) => (
                    <div
                      key={c.d}
                      title={c.d}
                      className="rounded-lg"
                      style={{
                        aspectRatio: "1 / 1",
                        background: c.done ? C.primaryDeep : c.logged ? C.primary : C.track,
                        outline: c.today ? `2px solid ${C.ink}` : "none",
                        outlineOffset: 1,
                      }}
                    />
                  ))}
                </div>
                <p className="text-[10px] mt-2" style={{ color: C.inkSoft }}>Azul claro: registro del día · azul oscuro: rutina completa</p>
              </div>

              <div className="rounded-3xl mt-4 p-5" style={{ background: C.card, border: `1px solid ${C.border}`, boxShadow: "0 1px 2px rgba(31,58,92,0.04), 0 6px 16px rgba(31,58,92,0.05)" }}>
                <h2 className="font-display font-bold text-lg mb-3 flex items-center gap-2">
                  <Trophy size={17} color={C.primaryDeep} /> Logros
                </h2>
                <div className="grid grid-cols-2 gap-2">
                  {achievements.map((a) => (
                    <div
                      key={a.key}
                      className="rounded-2xl px-3 py-2.5 text-xs font-semibold flex items-center gap-2"
                      style={a.done ? { background: C.primaryLight, color: C.primaryDeep } : { background: C.paper, color: C.inkSoft, opacity: 0.7 }}
                    >
                      <Trophy size={13} />
                      {a.label}
                    </div>
                  ))}
                </div>
              </div>
              </div>
            </div>
          )}

          {activeTab === "rutina" && (
            <div>
              <div className="flex gap-2 mb-4">
                {[{ key: "rutina", label: "Mi rutina" }, { key: "guia", label: "Guía por etapas" }].map((v) => (
                  <button
                    key={v.key}
                    onClick={() => setRuView(v.key)}
                    aria-pressed={ruView === v.key}
                    className="text-sm font-semibold px-4 py-2 rounded-full border transition-colors duration-200"
                    style={ruView === v.key ? { background: C.ink, color: C.paper, borderColor: C.ink } : { background: C.card, color: C.inkSoft, borderColor: C.border }}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
              {ruView === "guia" ? (
                <Guide
                  C={C}
                  stageKey={stageKey}
                  suggestedKey={suggestedStage}
                  onStage={(k) => saveProfile({ ...profile, rehabStage: k })}
                  injuryType={profile.injuryType}
                  injuryLabel={injuryLabel}
                  maxFlexion={profile.maxFlexion}
                  exercises={exercises}
                  onAdd={addGuideExercise}
                />
              ) : (
            <div className="rounded-3xl p-5 desk-narrow" style={{ background: C.card, border: `1px solid ${C.border}`, boxShadow: "0 1px 2px rgba(31,58,92,0.04), 0 6px 16px rgba(31,58,92,0.05)" }}>
              <h2 className="font-display font-bold text-lg mb-1 flex items-center gap-2">
                <ListChecks size={17} color={C.primaryDeep} /> Mi rutina
              </h2>
              <p className="text-xs mb-3 mt-2" style={{ color: C.inkSoft }}>
                Añade aquí los ejercicios que te haya indicado tu fisioterapeuta, con series y repeticiones si quieres anotarlas.
              </p>

              {suggestions.length > 0 && (
                <div className="mb-4">
                  <p className="label-caps text-[10px] mb-1.5" style={{ color: C.inkSoft }}>Sugeridos para tu lesión</p>
                  <div className="flex flex-wrap gap-2">
                    {suggestions.map((name) => (
                      <button
                        key={name}
                        onClick={() => addSuggestedExercise(name)}
                        className="text-xs font-medium px-3 py-1.5 rounded-full"
                        style={{ color: C.primaryDeep, border: `1.5px dashed ${C.primary}` }}
                      >
                        + {name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-col gap-1.5 mb-3">
                {exercises.map((ex) => (
                  <div key={ex.id} className="flex items-center justify-between text-sm rounded-xl px-3 py-2" style={{ background: C.paper }}>
                    <span>{ex.name}</span>
                    <button onClick={() => removeExercise(ex.id)}>
                      <Trash2 size={14} color={C.inkSoft} />
                    </button>
                  </div>
                ))}
                {exercises.length === 0 && (
                  <div
                    className="flex flex-col items-center justify-center gap-1.5 rounded-2xl py-6 text-center"
                    style={{ border: `2px dashed ${C.border}`, color: C.inkSoft }}
                  >
                    <ListChecks size={20} />
                    <span className="text-sm font-medium">Todavía no has añadido ejercicios</span>
                  </div>
                )}
              </div>
              <div className="flex gap-2">
                <input
                  value={newExercise}
                  onChange={(e) => setNewExercise(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && addExercise()}
                  placeholder="ej. Activación de cuádriceps 3x15"
                  className="flex-1 rounded-xl px-3 py-2 text-sm outline-none"
                  style={{ border: `1px solid ${C.border}`, boxSizing: "border-box" }}
                />
                <button onClick={addExercise} className="rounded-xl px-3" style={{ background: C.primary }}>
                  <Plus size={16} color="#fff" />
                </button>
              </div>
            </div>
              )}
            </div>
          )}

          {activeTab === "asistente" && (
            <Chat
              onOpenLegal={openLegal}
              C={C}
              profile={profile}
              entries={entries}
              exercises={exercises}
              stageLabel={`${stage.label} (${stage.when})`}
              injuryLabel={injuryLabel}
              weeks={weeksPost}
              daysToSurgery={daysToSurgery}
            />
          )}

          {activeTab === "perfil" && (
            <div className="desk-cols">
              <div>
              <div className="rounded-3xl p-5" style={{ background: C.card, border: `1px solid ${C.border}`, boxShadow: "0 1px 2px rgba(31,58,92,0.04), 0 6px 16px rgba(31,58,92,0.05)" }}>
                <h2 className="font-display font-bold text-lg mb-3 flex items-center gap-2">
                  <User size={17} color={C.primaryDeep} /> Perfil
                </h2>
                <div className="flex flex-col gap-3">
                  <div>
                    <label className="label-caps text-[10px] block mb-1" style={{ color: C.inkSoft }}>Fecha de la lesión</label>
                    <div className="rounded-xl overflow-hidden" style={{ border: `1px solid ${C.border}` }}>
                      <input
                        type="date"
                        value={profile.injuryDate}
                        onChange={(e) => saveProfile({ ...profile, injuryDate: e.target.value })}
                        className="w-full px-3 py-2 text-sm outline-none block"
                        style={{ background: C.card, boxSizing: "border-box", minWidth: 0, border: "none" }}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="label-caps text-[10px] block mb-1" style={{ color: C.inkSoft }}>Fecha de cirugía (si la tienes)</label>
                    <div className="rounded-xl overflow-hidden" style={{ border: `1px solid ${C.border}` }}>
                      <input
                        type="date"
                        value={profile.surgeryDate}
                        onChange={(e) => saveProfile({ ...profile, surgeryDate: e.target.value })}
                        className="w-full px-3 py-2 text-sm outline-none block"
                        style={{ background: C.card, boxSizing: "border-box", minWidth: 0, border: "none" }}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="label-caps text-[10px] block mb-1" style={{ color: C.inkSoft }}>Flexión máxima permitida (°)</label>
                    <input
                      type="number"
                      value={profile.maxFlexion}
                      onChange={(e) => saveProfile({ ...profile, maxFlexion: Number(e.target.value) })}
                      className="w-full rounded-xl px-3 py-2 text-sm font-display font-bold outline-none"
                      style={{ border: `1px solid ${C.border}`, boxSizing: "border-box" }}
                    />
                    <p className="text-xs mt-1" style={{ color: C.inkSoft }}>Actualízalo cuando tu médico o fisioterapeuta autorice más rango.</p>
                  </div>
                </div>
              </div>
              </div>

              <div>
              <div className="rounded-3xl mt-4 p-5" style={{ background: C.card, border: `1px solid ${C.border}`, boxShadow: "0 1px 2px rgba(31,58,92,0.04), 0 6px 16px rgba(31,58,92,0.05)" }}>
                <h2 className="font-display font-bold text-lg mb-1">Tipo de lesión</h2>
                <p className="text-xs mb-3" style={{ color: C.inkSoft }}>Esto adapta las sugerencias de ejercicios a tu caso.</p>
                <div className="grid grid-cols-3 gap-2">
                  {INJURY_TYPES.map((t) => (
                    <button
                      key={t.key}
                      onClick={() => saveProfile({ ...profile, injuryType: t.key })}
                      className="rounded-2xl p-2 flex flex-col items-center gap-1 transition-colors duration-200"
                      style={{
                        background: profile.injuryType === t.key ? C.primaryLight : C.paper,
                        border: `1.5px solid ${profile.injuryType === t.key ? C.primary : C.border}`,
                      }}
                    >
                      <div style={{ width: 44, height: 44 }}>
                        <KneeDiagram highlight={t.key} />
                      </div>
                      <span
                        className="text-[10px] font-semibold text-center leading-tight"
                        style={{ color: profile.injuryType === t.key ? C.primaryDeep : C.inkSoft }}
                      >
                        {t.label}
                      </span>
                    </button>
                  ))}
                </div>
                {profile.injuryType && (
                  <p className="text-xs mt-3" style={{ color: C.inkSoft }}>
                    {INJURY_TYPES.find((t) => t.key === profile.injuryType)?.blurb}
                  </p>
                )}
              </div>

              <div className="rounded-3xl mt-4 p-5" style={{ background: C.card, border: `1px solid ${C.border}`, boxShadow: "0 1px 2px rgba(31,58,92,0.04), 0 6px 16px rgba(31,58,92,0.05)" }}>
                <h2 className="font-display font-bold text-lg mb-1 flex items-center gap-2">
                  <Download size={17} color={C.primaryDeep} /> Copia de seguridad
                </h2>
                <p className="text-xs mb-3 mt-2" style={{ color: C.inkSoft }}>
                  Descarga todos tus datos (perfil, registros, rutina y fotos) en un archivo, o restaura una copia anterior.
                </p>
                <div className="flex gap-2 mb-3">
                  <button
                    onClick={exportData}
                    disabled={exportState === "preparing"}
                    className="flex-1 rounded-xl py-2.5 text-xs font-semibold flex items-center justify-center gap-1.5"
                    style={{ background: C.volt, color: C.ink }}
                  >
                    <Download size={14} />
                    {exportState === "preparing" ? "Preparando…" : "Exportar datos"}
                  </button>
                  <label
                    className="flex-1 rounded-xl py-2.5 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                    style={{ border: `1.5px solid ${C.primary}`, color: C.primaryDeep }}
                  >
                    <Upload size={14} />
                    Importar datos
                    <input type="file" accept="application/json" className="hidden" onChange={onImportFileSelected} />
                  </label>
                </div>
                {importPreview && (
                  <div className="rounded-xl p-3 mt-1" style={{ background: C.alertLight }}>
                    <p className="text-xs" style={{ color: C.alert }}>
                      Esto reemplazará todos tus datos actuales por los de esta copia de seguridad
                      {importPreview.data.exportedAt ? ` (del ${importPreview.data.exportedAt.slice(0, 10)})` : ""}. Esta acción no se puede deshacer.
                    </p>
                    <div className="flex gap-2 mt-2">
                      <button
                        onClick={confirmImport}
                        className="flex-1 rounded-lg py-2 text-xs font-semibold"
                        style={{ background: C.alert, color: "#fff" }}
                      >
                        {importState === "importing" ? "Restaurando…" : "Confirmar"}
                      </button>
                      <button
                        onClick={() => setImportPreview(null)}
                        className="flex-1 rounded-lg py-2 text-xs font-semibold"
                        style={{ border: `1px solid ${C.border}`, color: C.inkSoft }}
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                )}
                {importState === "done" && <p className="text-xs mt-2" style={{ color: C.primaryDeep }}>Datos restaurados ✓</p>}
                {importState === "error" && <p className="text-xs mt-2" style={{ color: C.alert }}>El archivo no es una copia de seguridad válida.</p>}
              </div>
              </div>
            </div>
          )}

          <div className="flex items-start gap-2 mt-5 text-xs px-1" style={{ color: C.inkSoft }}>
            <Info size={14} className="mt-0.5 shrink-0" />
            <p>Bisagra es una herramienta de seguimiento personal, no sustituye a tu equipo médico. Los ejercicios, rangos y tiempos de progresión deben ser indicados por tu traumatólogo y fisioterapeuta. Tus datos y fotos se guardan solo en este dispositivo. La única excepción es el chat con IA, si decides usarlo: tus mensajes (y, si lo permites, tu contexto) se envían para generar la respuesta; las fotos, nunca. Haz copias de seguridad desde Perfil con cierta frecuencia.
              {" "}
              <button onClick={() => openLegal("privacidad")} className="underline font-semibold">Privacidad</button>
              {" · "}
              <button onClick={() => openLegal("aviso-medico")} className="underline font-semibold">Aviso médico</button>
              {" · "}
              <button onClick={() => openLegal("aviso-legal")} className="underline font-semibold">Aviso legal</button>
              {LEGAL.email && (
                <>
                  {" · "}
                  <a href={`mailto:${LEGAL.email}?subject=${encodeURIComponent("Bisagra: comentarios")}`} className="underline font-semibold">Contacto</a>
                </>
              )}
            </p>
          </div>
        </div>
        </div>
      </div>

      {legal && <LegalModal C={C} section={legal} onSection={openLegal} onClose={closeLegal} />}

      {/* ---------- Toast ---------- */}
      {toastMsg && (
        <div className="toast fixed left-1/2 z-40" style={{ bottom: 96, transform: "translateX(-50%)" }}>
          <p
            className="text-sm font-semibold px-4 py-2.5 rounded-full whitespace-nowrap"
            style={{ background: C.ink, color: "#fff", boxShadow: "0 4px 14px rgba(31,58,92,0.35)" }}
          >
            {toastMsg}
          </p>
        </div>
      )}

      {/* ---------- Onboarding ---------- */}
      {showOnboarding && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-6" style={{ background: "rgba(20,32,45,0.55)" }}>
          <div className="pop-in w-full max-w-sm rounded-3xl p-6" style={{ background: C.card }}>
            <h2 className="font-display font-extrabold text-2xl mb-1" style={{ color: C.ink }}>Bienvenido a Bisagra</h2>
            <p className="text-sm mb-5" style={{ color: C.inkSoft }}>Tu compañera de recuperación de rodilla. Así está organizada:</p>
            <div className="flex flex-col gap-3 mb-6">
              {ONBOARDING_ITEMS.map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <div className="rounded-xl flex items-center justify-center shrink-0" style={{ width: 36, height: 36, background: C.primaryLight }}>
                    <item.icon size={17} color={C.primaryDeep} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold" style={{ color: C.ink }}>{item.title}</p>
                    <p className="text-xs" style={{ color: C.inkSoft }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs mb-3" style={{ color: C.inkSoft }}>
              Bisagra no sustituye a tu equipo médico. Lee el{" "}
              <button onClick={() => openLegal("aviso-medico")} className="underline font-semibold">aviso médico</button> y la{" "}
              <button onClick={() => openLegal("privacidad")} className="underline font-semibold">política de privacidad</button>.
            </p>
            <button onClick={dismissOnboarding} className="w-full rounded-xl py-3 text-sm font-semibold" style={{ background: C.volt, color: C.ink }}>
              Empezar
            </button>
            {Object.keys(entries).length === 0 && (
              <button onClick={startDemo} className="w-full rounded-xl py-3 text-sm font-semibold mt-2" style={{ border: `1.5px solid ${C.ink}`, color: C.ink }}>
                Ver un ejemplo primero
              </button>
            )}
          </div>
        </div>
      )}

      {/* ---------- Lightbox ---------- */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center px-6"
          style={{ background: "rgba(20,32,45,0.85)" }}
          onClick={() => setLightbox(null)}
        >
          <div className="w-full max-w-md" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-3">
              <span className="font-display font-bold text-sm" style={{ color: "#fff" }}>{lightbox.date}</span>
              <div className="flex items-center gap-3">
                <button onClick={() => deletePhoto(lightbox.date)}>
                  <Trash2 size={18} color="#fff" />
                </button>
                <button onClick={() => setLightbox(null)}>
                  <X size={20} color="#fff" />
                </button>
              </div>
            </div>
            <img src={lightbox.src} alt={lightbox.date} className="w-full rounded-2xl object-contain" />
          </div>
        </div>
      )}

      {/* ---------- Bottom tab bar ---------- */}
      <div className="desk-hide fixed bottom-0 left-0 right-0" style={{ background: C.card, borderTop: `1px solid ${C.border}` }}>
        <div className="max-w-md mx-auto relative grid grid-cols-6 px-2">
          <div
            className="absolute top-0 transition-transform duration-300"
            style={{
              width: `calc(${100 / TABS.length}% - 8px)`,
              height: "3px",
              background: C.orange,
              transform: `translateX(calc(${tabIndex * 100}% + ${tabIndex * 8}px))`,
              marginLeft: 4,
              transitionTimingFunction: "cubic-bezier(0.34, 1.2, 0.64, 1)",
            }}
          />
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.key;
            return (
              <button
                key={t.key}
                onClick={() => setActiveTab(t.key)}
                className="relative flex flex-col items-center gap-0.5 py-2.5"
              >
                <Icon size={19} color={active ? C.primaryDeep : C.inkSoft} style={{ transition: "color 0.2s" }} />
                <span className="text-[10px] font-medium" style={{ color: active ? C.primaryDeep : C.inkSoft, transition: "color 0.2s" }}>
                  {t.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
