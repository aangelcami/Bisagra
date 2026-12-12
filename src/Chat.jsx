import React, { useState, useEffect, useRef } from "react";
import { Send, Sparkles, Trash2 } from "lucide-react";

const CHAT_KEY = "bisagra-chat";
const CONSENT_KEY = "bisagra-ai-consent";
const SHARE_KEY = "bisagra-ai-share";

async function load(key) {
  try {
    const r = await window.storage.get(key, false);
    return r && r.value != null ? r.value : null;
  } catch {
    return null;
  }
}
async function save(key, value) {
  try {
    await window.storage.set(key, value, false);
  } catch {}
}

function Inline({ text }) {
  const parts = String(text).split(/(\*\*[^*]+\*\*)/g);
  return parts.map((p, i) =>
    p.startsWith("**") && p.endsWith("**") && p.length > 4 ? <strong key={i}>{p.slice(2, -2)}</strong> : <React.Fragment key={i}>{p}</React.Fragment>
  );
}

// Mini formateador: párrafos, listas con guion/asterisco/número y **negrita**. Sin HTML.
function Rich({ text }) {
  const lines = String(text).split("\n");
  const blocks = [];
  let list = null;
  lines.forEach((raw) => {
    const line = raw.trimEnd();
    const m = line.match(/^\s*(?:[-*•]|\d+[.)])\s+(.*)$/);
    if (m) {
      if (!list) {
        list = [];
        blocks.push({ type: "ul", items: list });
      }
      list.push(m[1]);
    } else if (line.trim() === "") {
      list = null;
    } else {
      list = null;
      blocks.push({ type: "p", text: line.replace(/^#+\s*/, "") });
    }
  });
  return (
    <div className="space-y-2">
      {blocks.map((b, i) =>
        b.type === "ul" ? (
          <ul key={i} className="list-disc pl-5 space-y-1">
            {b.items.map((it, j) => (
              <li key={j}><Inline text={it} /></li>
            ))}
          </ul>
        ) : (
          <p key={i}><Inline text={b.text} /></p>
        )
      )}
    </div>
  );
}

function errorText(status, code) {
  if (status === 503 || status === 404 || code === "not_configured")
    return "El asistente todavía no está activado en esta web. Quien la administra debe añadir la clave de IA en Vercel (te lo explico en el README).";
  if (status === 429 || code === "rate_limited") return "Demasiadas preguntas seguidas. Espera unos minutos y vuelve a intentarlo.";
  if (code === "timeout") return "La respuesta ha tardado demasiado. Inténtalo de nuevo.";
  return "No he podido responder ahora mismo. Inténtalo de nuevo en un momento.";
}

export default function Chat({ onOpenLegal, C, profile, entries, exercises, stageLabel, injuryLabel, weeks, daysToSurgery }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [consent, setConsent] = useState(null); // null = cargando
  const [share, setShare] = useState(true);
  const endRef = useRef(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      const c = await load(CONSENT_KEY);
      const s = await load(SHARE_KEY);
      const h = await load(CHAT_KEY);
      if (!alive) return;
      setConsent(c === "true");
      if (s === "false") setShare(false);
      try {
        const arr = h ? JSON.parse(h) : [];
        if (Array.isArray(arr)) setMessages(arr.filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string"));
      } catch {}
    })();
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (endRef.current) endRef.current.scrollIntoView({ block: "end" });
  }, [messages, loading, error]);

  function buildCtx() {
    const dates = Object.keys(entries || {}).sort().reverse().slice(0, 7);
    return {
      injury: injuryLabel,
      stage: stageLabel,
      phase: profile.phase === "prehab" ? "antes de la cirugía" : "después de la cirugía",
      weeksSinceSurgery: weeks == null ? undefined : weeks,
      daysToSurgery: daysToSurgery == null ? undefined : daysToSurgery,
      maxFlexion: profile.maxFlexion,
      routine: (exercises || []).map((e) => e.name),
      recent: dates.map((d) => ({
        date: d,
        flexion: entries[d].flexion,
        pain: entries[d].pain,
        swelling: entries[d].swelling,
        exercisesDone: Array.isArray(entries[d].exercisesDone) ? entries[d].exercisesDone.length : undefined,
      })),
    };
  }

  async function send(text) {
    const t = String(text ?? input).trim();
    if (!t || loading) return;
    const prev = messages;
    const next = [...prev, { role: "user", content: t }];
    setMessages(next);
    setInput("");
    setError("");
    setLoading(true);
    try {
      const r = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: next.slice(-12), shareContext: share, context: share ? buildCtx() : undefined }),
      });
      let data = null;
      try {
        data = await r.json();
      } catch {}
      if (r.ok && data && data.reply) {
        const done = [...next, { role: "assistant", content: data.reply }];
        setMessages(done);
        save(CHAT_KEY, JSON.stringify(done.slice(-40)));
      } else {
        setMessages(prev);
        setInput(t);
        setError(errorText(r.status, data && data.error));
      }
    } catch {
      setMessages(prev);
      setInput(t);
      setError("No he podido conectar. Revisa tu conexión e inténtalo de nuevo.");
    } finally {
      setLoading(false);
    }
  }

  function clearChat() {
    setMessages([]);
    setError("");
    save(CHAT_KEY, "[]");
  }

  async function accept() {
    setConsent(true);
    await save(CONSENT_KEY, "true");
  }

  function toggleShare() {
    const v = !share;
    setShare(v);
    save(SHARE_KEY, v ? "true" : "false");
  }

  const suggestions = [
    "Revisa mi rutina y dime qué ajustarías para mi etapa.",
    "Explícame en qué consiste mi etapa actual y qué debería conseguir.",
    "Hoy tengo más hinchazón de lo normal, ¿qué puedo hacer?",
    "¿Cómo mantengo la forma sin cargar la rodilla?",
    "Prepárame preguntas para mi próxima cita con el fisio.",
    "Hoy estoy desanimado, ¿me ayudas?",
  ];

  if (consent === null) {
    return <div className="rounded-3xl p-5" style={{ background: C.card, border: `1px solid ${C.border}`, minHeight: 200 }} />;
  }

  if (!consent) {
    return (
      <div className="rounded-3xl p-5 desk-narrow" style={{ background: C.card, border: `1px solid ${C.border}` }}>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-11 h-11 rounded-2xl flex items-center justify-center" style={{ background: C.primaryLight, color: C.primaryDeep }}>
            <Sparkles size={22} />
          </div>
          <div>
            <h3 className="font-display font-extrabold text-xl" style={{ color: C.ink }}>Asistente de rehabilitación</h3>
            <p className="text-xs" style={{ color: C.inkSoft }}>Chat con IA para dudas y rutina</p>
          </div>
        </div>
        <p className="text-sm mb-3" style={{ color: C.ink }}>
          Puedes conversar para mejorar tu rutina, entender tu etapa, preparar tus citas o pedir ánimos.
        </p>
        <ul className="text-sm space-y-2 mb-4" style={{ color: C.inkSoft }}>
          <li>• Tus mensajes se envían a un servidor y a Anthropic (Claude) para generar la respuesta.</li>
          <li>• Tus fotos nunca se envían. Tú decides si compartir tu contexto (lesión, etapa y últimos registros).</li>
          <li>• La conversación se guarda solo en este dispositivo y puedes borrarla cuando quieras.</li>
          <li>• Es una ayuda orientativa: no diagnostica ni sustituye a tu cirujano ni a tu fisioterapeuta.</li>
        </ul>
        {onOpenLegal && (
          <p className="text-xs mb-3" style={{ color: C.inkSoft }}>
            Más detalle en la{" "}
            <button onClick={() => onOpenLegal("privacidad")} className="underline font-semibold">política de privacidad</button> y el{" "}
            <button onClick={() => onOpenLegal("aviso-medico")} className="underline font-semibold">aviso médico</button>.
          </p>
        )}
        <button onClick={accept} className="w-full rounded-2xl py-3 font-semibold text-white" style={{ background: C.primaryDeep }}>
          Entiendo, activar el asistente
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-3xl flex flex-col overflow-hidden desk-narrow" style={{ background: C.card, border: `1px solid ${C.border}`, height: "min(calc(100dvh - 19rem), 680px)", minHeight: 360 }}>
      <div className="flex items-center justify-between px-4 py-3" style={{ borderBottom: `1px solid ${C.border}` }}>
        <div className="flex items-center gap-2">
          <Sparkles size={18} style={{ color: C.primaryDeep }} />
          <span className="font-display font-bold" style={{ color: C.ink }}>Asistente</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={toggleShare}
            className="text-xs font-semibold rounded-full px-3 py-1.5"
            style={share ? { background: C.primaryLight, color: C.primaryDeep } : { background: C.track, color: C.inkSoft }}
            aria-pressed={share}
            title="Si está activado, el asistente conoce tu lesión, etapa y últimos registros"
          >
            {share ? "Con mis datos" : "Sin mis datos"}
          </button>
          {messages.length > 0 && (
            <button onClick={clearChat} className="p-2 rounded-full" style={{ color: C.inkSoft }} aria-label="Borrar conversación">
              <Trash2 size={16} />
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {messages.length === 0 && (
          <div>
            <div className="rounded-2xl p-4 mb-4 text-sm" style={{ background: C.primaryLight, color: C.ink }}>
              Hola, soy tu asistente. Cuéntame cómo vas o elige una pregunta. Recuerda: lo que decidan tu cirujano y tu fisio siempre manda.
            </div>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="text-left text-xs font-medium rounded-2xl px-3 py-2"
                  style={{ background: C.card, border: `1px solid ${C.border}`, color: C.primaryDeep }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
            <div
              className="rounded-2xl px-4 py-2.5 text-sm max-w-[88%]"
              style={m.role === "user" ? { background: C.primaryDeep, color: "#fff" } : { background: C.primaryLight, color: C.ink }}
            >
              {m.role === "user" ? <span style={{ whiteSpace: "pre-wrap" }}>{m.content}</span> : <Rich text={m.content} />}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="rounded-2xl px-4 py-3 text-sm" style={{ background: C.primaryLight, color: C.inkSoft }} aria-live="polite">
              Escribiendo…
            </div>
          </div>
        )}
        {error && (
          <div className="rounded-2xl px-4 py-3 text-sm" style={{ background: C.alertLight, color: C.alert }} role="alert">
            {error}
          </div>
        )}
        <div ref={endRef} />
      </div>

      <form
        className="flex items-end gap-2 p-3"
        style={{ borderTop: `1px solid ${C.border}` }}
        onSubmit={(e) => {
          e.preventDefault();
          send();
        }}
      >
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              send();
            }
          }}
          rows={1}
          maxLength={1000}
          placeholder="Escribe tu duda…"
          className="flex-1 resize-none rounded-2xl px-4 py-2.5 text-sm outline-none"
          style={{ background: C.paper, border: `1px solid ${C.border}`, color: C.ink, maxHeight: 120 }}
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="w-11 h-11 rounded-2xl flex items-center justify-center text-white disabled:opacity-40"
          style={{ background: C.primaryDeep }}
          aria-label="Enviar"
        >
          <Send size={18} />
        </button>
      </form>
    </div>
  );
}
