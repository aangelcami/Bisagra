import React, { useState } from "react";
import { BookOpen, Check, Plus, ChevronDown, AlertTriangle, Info } from "lucide-react";
import {
  STAGES, stageByKey, exercisesFor, INJURY_NOTES, RED_FLAGS, RETURN_TO_SPORT, GUIDE_SOURCES,
} from "./data/rehab";

const CARD_SHADOW = "0 1px 2px rgba(31,58,92,0.04), 0 6px 16px rgba(31,58,92,0.05)";

function Card({ C, children, className = "", style = {} }) {
  return (
    <div className={`rounded-3xl p-5 ${className}`} style={{ background: C.card, border: `1px solid ${C.border}`, boxShadow: CARD_SHADOW, ...style }}>
      {children}
    </div>
  );
}

function Bullets({ items, color, mark = "•" }) {
  return (
    <ul className="space-y-1.5 text-sm">
      {items.map((t) => (
        <li key={t} className="flex gap-2" style={{ color }}>
          <span className="shrink-0">{mark}</span>
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Guide({ C, stageKey, suggestedKey, onStage, injuryType, injuryLabel, maxFlexion, exercises, onAdd }) {
  const [open, setOpen] = useState(null);
  const [showFlags, setShowFlags] = useState(false);
  const stage = stageByKey(stageKey);
  const list = exercisesFor(stageKey, injuryType);
  const notes = INJURY_NOTES[injuryType] || INJURY_NOTES.other;
  const added = (id) => exercises.some((e) => e.guideId === id);

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-2 rounded-2xl px-4 py-3 text-xs" style={{ background: C.primaryLight, color: C.ink }}>
        <Info size={14} className="mt-0.5 shrink-0" style={{ color: C.primaryDeep }} />
        <p>
          Guía orientativa basada en protocolos clínicos públicos. Los plazos y ejercicios reales los decide tu cirujano y tu fisioterapeuta: úsala para entender el camino y preparar tus preguntas, no para saltarte etapas.
        </p>
      </div>

      {/* Selector de etapa */}
      <div>
        <p className="label-caps text-[10px] mb-2" style={{ color: C.inkSoft }}>Etapa</p>
        <div className="flex flex-wrap gap-2">
          {STAGES.map((s) => {
            const active = s.key === stageKey;
            return (
              <button
                key={s.key}
                onClick={() => {
                  setOpen(null);
                  onStage(s.key);
                }}
                aria-pressed={active}
                className="text-xs font-semibold px-3.5 py-2 rounded-full border transition-colors duration-200"
                style={active ? { background: C.ink, color: C.paper, borderColor: C.ink } : { background: C.card, color: C.inkSoft, borderColor: C.border }}
              >
                {s.short}
                {s.key === suggestedKey && !active ? " ·" : ""}
              </button>
            );
          })}
        </div>
        {stageKey !== suggestedKey && (
          <button onClick={() => onStage("")} className="text-xs mt-2 underline" style={{ color: C.primaryDeep }}>
            Volver a la etapa sugerida ({stageByKey(suggestedKey).short})
          </button>
        )}
      </div>

      <div className="desk-cols">
        <div className="space-y-4">
          <Card C={C}>
            <p className="label-caps text-[10px] mb-1" style={{ color: C.primaryDeep }}>{stage.when}</p>
            <h3 className="font-display font-extrabold text-xl mb-2" style={{ color: C.ink }}>{stage.label}</h3>
            <p className="text-sm mb-4" style={{ color: C.ink }}>{stage.goal}</p>
            <p className="label-caps text-[10px] mb-1.5" style={{ color: C.inkSoft }}>En qué te centras</p>
            <Bullets items={stage.focus} color={C.ink} mark="✓" />
            <p className="label-caps text-[10px] mt-4 mb-1.5" style={{ color: C.alert }}>Qué evitar</p>
            <Bullets items={stage.avoid} color={C.ink} mark="✕" />
          </Card>

          <Card C={C}>
            <p className="label-caps text-[10px] mb-1.5" style={{ color: C.inkSoft }}>Tu lesión: {injuryLabel}</p>
            <Bullets items={notes} color={C.ink} />
          </Card>

          <Card C={C}>
            <h3 className="font-display font-bold text-base mb-2" style={{ color: C.ink }}>
              {stage.key === "prehab" ? "Qué suele buscarse antes de operar" : "Para pasar a la siguiente etapa se suele pedir"}
            </h3>
            <Bullets items={stage.criteria} color={C.ink} mark="◦" />
            <p className="text-xs mt-3" style={{ color: C.inkSoft }}>
              Pasar de etapa depende de estos criterios, no solo del calendario. Tu equipo los comprueba.
            </p>
          </Card>

          {stage.key === "e4" && (
            <Card C={C}>
              <h3 className="font-display font-bold text-base mb-2" style={{ color: C.ink }}>Criterios habituales de vuelta al deporte</h3>
              <Bullets items={RETURN_TO_SPORT} color={C.ink} mark="◦" />
            </Card>
          )}

          <Card C={C}>
            <h3 className="font-display font-bold text-base mb-2" style={{ color: C.ink }}>Preguntas para tu próxima cita</h3>
            <Bullets items={stage.questions} color={C.ink} mark="?" />
          </Card>
        </div>

        <div className="space-y-4">
          <div>
            <p className="label-caps text-[10px] mb-2 flex items-center gap-1.5" style={{ color: C.inkSoft }}>
              <BookOpen size={12} /> Ejercicios recomendados · {list.length}
            </p>
            <div className="space-y-2">
              {list.map((ex) => {
                const isOpen = open === ex.id;
                const extra = ex.cautionBy && ex.cautionBy[injuryType];
                return (
                  <div key={ex.id} className="rounded-2xl overflow-hidden" style={{ background: C.card, border: `1px solid ${C.border}`, boxShadow: CARD_SHADOW }}>
                    <button
                      onClick={() => setOpen(isOpen ? null : ex.id)}
                      className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left"
                      aria-expanded={isOpen}
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold" style={{ color: C.ink }}>{ex.name}</p>
                        <p className="text-xs mt-0.5" style={{ color: C.inkSoft }}>
                          {ex.kind} · {ex.short}
                          {ex.clearance ? " · con visto bueno" : ""}
                        </p>
                      </div>
                      <ChevronDown size={18} style={{ color: C.inkSoft, transform: isOpen ? "rotate(180deg)" : "none", transition: "transform 0.2s" }} />
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-4">
                        <p className="text-sm mb-3" style={{ color: C.ink }}>{ex.goal}</p>
                        <ol className="space-y-1.5 text-sm mb-3 list-decimal pl-5" style={{ color: C.ink }}>
                          {ex.steps.map((s) => <li key={s}>{s}</li>)}
                        </ol>
                        <p className="text-xs font-semibold mb-2" style={{ color: C.primaryDeep }}>Dosis orientativa: {ex.dose}</p>
                        {ex.usesRange && (
                          <p className="text-xs mb-2" style={{ color: C.ink }}>Tu límite actual de flexión: <strong>{maxFlexion}°</strong>.</p>
                        )}
                        {(ex.clearance || ex.caution || extra) && (
                          <div className="flex gap-2 rounded-xl px-3 py-2 text-xs mb-3" style={{ background: C.alertLight, color: C.ink }}>
                            <AlertTriangle size={14} className="mt-0.5 shrink-0" style={{ color: C.alert }} />
                            <div className="space-y-1">
                              {ex.clearance && <p><strong>Solo con el visto bueno de tu fisio o cirujano.</strong></p>}
                              {ex.caution && <p>{ex.caution}</p>}
                              {extra && <p><strong>En tu lesión:</strong> {extra}</p>}
                            </div>
                          </div>
                        )}
                        <p className="text-xs mb-3" style={{ color: C.inkSoft }}>Para si notas dolor agudo o si la rodilla se hincha más.</p>
                        <button
                          onClick={() => onAdd(ex)}
                          disabled={added(ex.id)}
                          className="w-full rounded-xl py-2.5 text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-60"
                          style={added(ex.id) ? { background: C.primaryLight, color: C.primaryDeep } : { background: C.primaryDeep, color: "#fff" }}
                        >
                          {added(ex.id) ? <><Check size={15} /> En tu rutina</> : <><Plus size={15} /> Añadir a mi rutina</>}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <Card C={C} style={{ borderColor: C.alert }}>
            <button onClick={() => setShowFlags(!showFlags)} className="w-full flex items-center justify-between text-left" aria-expanded={showFlags}>
              <span className="font-display font-bold text-base flex items-center gap-2" style={{ color: C.ink }}>
                <AlertTriangle size={17} style={{ color: C.alert }} /> Señales de alarma
              </span>
              <ChevronDown size={18} style={{ color: C.inkSoft, transform: showFlags ? "rotate(180deg)" : "none", transition: "transform 0.2s" }} />
            </button>
            {showFlags && (
              <div className="mt-3">
                <p className="text-xs mb-2" style={{ color: C.inkSoft }}>Si te ocurre alguna, contacta hoy con tu equipo médico o con urgencias (112 en España):</p>
                <Bullets items={RED_FLAGS} color={C.ink} />
              </div>
            )}
          </Card>

          <div className="text-xs px-1" style={{ color: C.inkSoft }}>
            <p className="mb-1.5">Fuentes consultadas:</p>
            <ul className="space-y-1">
              {GUIDE_SOURCES.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noreferrer noopener" className="underline" style={{ color: C.primaryDeep }}>{s.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
