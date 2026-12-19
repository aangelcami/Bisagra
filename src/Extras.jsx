import React, { useState } from "react";
import { X, Download, Info } from "lucide-react";

// ---------------------------------------------------------------------------
// Detección del entorno
// ---------------------------------------------------------------------------

/** Devuelve "tiktok", "instagram", "facebook", "otro" (otro navegador interno) o null si es un navegador normal. */
export function detectInApp() {
  if (typeof navigator === "undefined") return null;
  const ua = navigator.userAgent || "";
  if (/musical_ly|TikTok|BytedanceWebview|Bytedance/i.test(ua)) return "tiktok";
  if (/Instagram/i.test(ua)) return "instagram";
  if (/FBAN|FBAV|FB_IAB/i.test(ua)) return "facebook";
  if (/Snapchat|Line\/|Twitter for|LinkedInApp|Pinterest/i.test(ua)) return "otro";
  return null;
}

export function isIos() {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent || "";
  // iPadOS moderno se presenta como Mac con pantalla táctil.
  return /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
}

export function isStandalone() {
  if (typeof window === "undefined") return false;
  try {
    return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone === true;
  } catch {
    return false;
  }
}

function safeGet(store, key) {
  try {
    return window[store].getItem(key);
  } catch {
    return null;
  }
}
function safeSet(store, key, value) {
  try {
    window[store].setItem(key, value);
  } catch {
    /* sin almacenamiento: no pasa nada */
  }
}

// ---------------------------------------------------------------------------
// Avisos
// ---------------------------------------------------------------------------

const APP_NAME = { tiktok: "TikTok", instagram: "Instagram", facebook: "Facebook", otro: "esta aplicación" };
const APP_STEPS = {
  tiktok: "Toca los tres puntos (⋯) de arriba a la derecha y elige «Abrir en el navegador».",
  instagram: "Toca los tres puntos (⋯) de arriba a la derecha y elige «Abrir en el navegador externo».",
  facebook: "Toca los tres puntos (⋯) y elige «Abrir en el navegador».",
  otro: "Busca el menú (⋯) o el icono de compartir y elige «Abrir en el navegador».",
};

function Band({ C, children, onClose, tone = "alert" }) {
  const bg = tone === "alert" ? C.alertLight : C.primaryLight;
  const bd = tone === "alert" ? C.orange : C.border;
  return (
    <div className="flex items-start gap-2 px-3 py-2.5 mb-3 text-xs" role="status" style={{ background: bg, border: `1px solid ${bd}`, color: C.ink }}>
      <Info size={15} className="shrink-0 mt-0.5" />
      <div className="flex-1 leading-relaxed">{children}</div>
      {onClose && (
        <button onClick={onClose} aria-label="Cerrar aviso" className="shrink-0 p-0.5">
          <X size={15} />
        </button>
      )}
    </div>
  );
}

/** Aviso cuando la web se abre dentro del navegador interno de TikTok, Instagram, etc. */
export function InAppBanner({ C }) {
  const app = detectInApp();
  const [hidden, setHidden] = useState(() => safeGet("sessionStorage", "bisagra-inapp-hide") === "1");
  const [copied, setCopied] = useState(false);
  if (!app || hidden) return null;

  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.origin + "/");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* si no se puede copiar, los pasos de arriba siguen valiendo */
    }
  }

  return (
    <Band
      C={C}
      onClose={() => {
        safeSet("sessionStorage", "bisagra-inapp-hide", "1");
        setHidden(true);
      }}
    >
      <p className="font-semibold mb-0.5">Estás viendo Bisagra dentro de {APP_NAME[app]}</p>
      <p>
        Aquí tus datos pueden borrarse al cerrar y no se puede instalar. {APP_STEPS[app]}
      </p>
      <button onClick={copy} className="mt-1.5 underline font-semibold">
        {copied ? "Enlace copiado" : "O copia el enlace y pégalo en tu navegador"}
      </button>
    </Band>
  );
}

/** Consejo de instalación en iPhone/iPad (Safari no ofrece botón de instalar). */
export function IosInstallTip({ C }) {
  const [hidden, setHidden] = useState(() => safeGet("localStorage", "bisagra-ios-tip") === "1");
  if (hidden || !isIos() || isStandalone() || detectInApp()) return null;
  return (
    <Band
      C={C}
      tone="info"
      onClose={() => {
        safeSet("localStorage", "bisagra-ios-tip", "1");
        setHidden(true);
      }}
    >
      <p className="font-semibold mb-0.5">Instálala en tu iPhone</p>
      <p>En Safari, toca el botón Compartir (el cuadrado con la flecha) y luego «Añadir a pantalla de inicio». Así se abre como una app.</p>
    </Band>
  );
}

/** Recordatorio de copia de seguridad (los datos solo viven en este dispositivo). */
export function BackupReminder({ C, onExport, onSnooze, busy }) {
  return (
    <Band C={C} tone="info" onClose={onSnooze}>
      <p className="font-semibold mb-0.5">Haz una copia de seguridad</p>
      <p>Tus datos solo están en este dispositivo. Si cambias de móvil o borras los datos del navegador, se pierden. Descárgalos en un archivo para guardarlos.</p>
      <button onClick={onExport} disabled={busy} className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold" style={{ background: C.volt, color: C.ink }}>
        <Download size={13} />
        {busy ? "Preparando…" : "Exportar ahora"}
      </button>
    </Band>
  );
}

/** Banda fija mientras se ve el ejemplo. */
export function DemoBanner({ C, onExit }) {
  return (
    <div className="flex items-center gap-3 px-3 py-2.5 mb-3 text-xs" style={{ background: C.volt, color: C.ink, border: `1px solid ${C.ink}` }} role="status">
      <p className="flex-1 leading-snug">
        <strong>Estás viendo un ejemplo</strong> con datos inventados. No se guarda nada.
      </p>
      <button onClick={onExit} className="shrink-0 px-3 py-1.5 font-semibold" style={{ background: C.ink, color: "#fff" }}>
        Empezar con mis datos
      </button>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Datos de ejemplo (nunca se guardan)
// ---------------------------------------------------------------------------

function ds(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const da = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${da}`;
}
function shift(todayStr, n) {
  const d = new Date(todayStr + "T00:00:00");
  d.setDate(d.getDate() + n);
  return ds(d);
}

/**
 * Devuelve { profile, exercises, entries } con 24 días de seguimiento inventado de una rehabilitación de LCA.
 * Los valores son ficticios y solo sirven para enseñar cómo se ve la app.
 */
export function buildDemo(todayStr, exerciseNames) {
  const DAYS = 24;
  const names = (exerciseNames || []).slice(0, 4);
  const exercises = names.map((name, i) => ({ id: `demo-${i + 1}`, name }));
  const swell = ["Moderada", "Moderada", "Moderada", "Leve", "Moderada", "Leve", "Leve", "Leve", "Ninguna", "Leve", "Leve", "Ninguna"];
  const notes = {
    3: "Ejemplo: hoy me ha costado más doblar por la mañana.",
    10: "Ejemplo: he notado menos tirantez al terminar.",
    17: "Ejemplo: buena sesión con el fisio.",
  };
  const entries = {};
  for (let i = 0; i < DAYS; i++) {
    const date = shift(todayStr, i - (DAYS - 1));
    const progress = i / (DAYS - 1);
    const wobble = ((i * 7) % 5) - 2; // variación pequeña y determinista
    const flexion = Math.max(15, Math.round(20 + progress * 68 + wobble));
    const pain = Math.max(1, Math.min(8, Math.round(6 - progress * 4 + (((i * 3) % 3) - 1))));
    const done = names.length ? exercises.slice(0, 1 + ((i + (i > 10 ? 2 : 0)) % names.length)).map((e) => e.id) : [];
    entries[date] = {
      flexion,
      pain,
      swelling: swell[Math.min(swell.length - 1, Math.floor(i / 2))],
      exercisesDone: done,
      notes: notes[i] || "",
      loggedAt: date + "T20:00:00.000Z",
    };
  }
  const profile = {
    injuryDate: shift(todayStr, -75),
    surgeryDate: shift(todayStr, -(DAYS + 4)),
    maxFlexion: 90,
    phase: "postop",
    injuryType: "acl",
    rehabStage: "",
  };
  return { profile, exercises, entries };
}
