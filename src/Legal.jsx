import React, { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { LEGAL } from "./legal.js";

export const LEGAL_SECTIONS = [
  { id: "privacidad", label: "Privacidad" },
  { id: "aviso-medico", label: "Aviso médico" },
  { id: "aviso-legal", label: "Aviso legal" },
];

const owner = LEGAL.owner || "[nombre del titular: pendiente de completar]";
const email = LEGAL.email || "[correo de contacto: pendiente de completar]";

function H({ children }) {
  return <h3 className="font-display text-xl mt-6 mb-2">{children}</h3>;
}
function P({ children }) {
  return <p className="text-sm leading-relaxed mb-3">{children}</p>;
}
function L({ items }) {
  return (
    <ul className="text-sm leading-relaxed mb-3 space-y-1.5" style={{ listStyle: "disc", paddingLeft: "1.2rem" }}>
      {items.map((t, i) => (
        <li key={i}>{t}</li>
      ))}
    </ul>
  );
}

function Privacidad() {
  return (
    <>
      <P>Última actualización: {LEGAL.updated}. Te lo contamos en claro: Bisagra está pensada para que tus datos se queden contigo.</P>

      <H>1. Quién es el responsable</H>
      <P>Responsable: {owner}. Contacto: {email}.</P>

      <H>2. Qué datos usa la app y dónde se guardan</H>
      <P>
        Tu perfil (tipo de lesión, fecha de cirugía, límite de flexión), tus registros diarios (flexión, dolor, hinchazón, notas, ejercicios), tu rutina y tus
        fotos se guardan <strong>solo en tu dispositivo</strong>, dentro del navegador. No hay cuentas ni registro, y Bisagra no tiene una base de datos con tu
        información. Son datos de salud, que la ley considera especialmente sensibles, y por eso no salen de tu dispositivo salvo en el caso del chat que se
        explica abajo.
      </P>

      <H>3. Chat con IA (opcional)</H>
      <P>Solo si activas el asistente y escribes en él:</P>
      <L
        items={[
          "Se envían tus últimos mensajes (hasta 12) a una función en el servidor de Bisagra, que los reenvía a Anthropic (el proveedor de la IA Claude) para generar la respuesta.",
          "Si activas «compartir mi contexto», se añade: tipo de lesión, etapa, semanas desde la cirugía o días hasta ella, flexión máxima permitida, nombres de tus ejercicios y tus últimos 10 registros (fecha, flexión, dolor, hinchazón y número de ejercicios hechos). Tus notas escritas y tus fotos nunca se envían.",
          "Base legal: tu consentimiento, que das al pulsar «Entiendo, activar el asistente». Puedes retirarlo cuando quieras dejando de usar el chat o borrando la conversación.",
          "El servidor de Bisagra no guarda tus mensajes ni las respuestas. Anthropic los trata como proveedor según sus propias condiciones; consulta su política de privacidad en anthropic.com.",
          "Evita escribir en el chat datos que te identifiquen (nombre completo, DNI, teléfono, dirección).",
        ]}
      />

      <H>4. Lo que Bisagra no hace</H>
      <L
        items={[
          "No usa cookies de seguimiento ni de publicidad.",
          "No incluye anuncios ni perfiles publicitarios.",
          "Mide visitas de forma anónima y agregada con Vercel Web Analytics (páginas vistas, país, tipo de dispositivo y navegador). Según indica Vercel, funciona sin cookies y sin identificarte. No se miden tus registros, tus notas ni tus fotos.",
          "No vende ni cede tus datos a terceros.",
        ]}
      />
      <P>
        Para funcionar sin conexión, la app guarda en tu navegador una copia de sus propios archivos (esto no contiene tus datos).
      </P>

      <H>5. Servidores y transferencias</H>
      <P>
        La web se aloja en Vercel. Como cualquier servidor, puede registrar de forma técnica datos como tu dirección IP al recibir una petición. Bisagra usa la IP
        solo para limitar el número de mensajes de chat por persona y evitar abusos, y la mantiene en memoria unos minutos. Vercel y Anthropic pueden tratar datos en
        Estados Unidos u otros países fuera del Espacio Económico Europeo, con las garantías que ofrecen en sus condiciones.
      </P>

      <H>6. Cuánto tiempo se conservan</H>
      <P>
        Lo que está en tu dispositivo se conserva hasta que lo borres (desde el chat puedes borrar la conversación; el resto, desde los ajustes de tu navegador o
        desinstalando la app). Haz copias con «Exportar datos» en Perfil: si borras los datos del navegador o cambias de móvil, sin copia no se pueden recuperar.
      </P>

      <H>7. Tus derechos</H>
      <P>
        Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad, y retirar tu consentimiento, escribiendo a {email}. Como
        los datos están en tu dispositivo, la mayoría los controlas tú directamente. Si crees que no se han respetado tus derechos, puedes reclamar ante la Agencia
        Española de Protección de Datos (aepd.es).
      </P>

      <H>8. Menores y seguridad</H>
      <P>
        Bisagra no está dirigida a menores de 14 años; si eres menor, úsala con la supervisión de tu madre, padre o tutor. Los datos del dispositivo no están cifrados
        por la app: quien tenga acceso a tu móvil desbloqueado podría verlos, así que protege tu dispositivo con bloqueo de pantalla.
      </P>
    </>
  );
}

function AvisoMedico() {
  return (
    <>
      <P>Última actualización: {LEGAL.updated}.</P>
      <H>Bisagra no es un servicio médico</H>
      <P>
        Bisagra es una herramienta de seguimiento personal y de información general. No diagnostica, no trata, no receta y no sustituye a tu traumatólogo, cirujano ni
        fisioterapeuta.
      </P>
      <L
        items={[
          "Los rangos de movimiento, la carga y los plazos de tu recuperación los decide tu equipo médico. Si lo que ves en la app difiere de lo que te han indicado, vale lo que te han indicado ellos.",
          "Los ejercicios de la guía son ejemplos generales y orientativos, no una pauta personalizada. Pregunta a tu fisioterapeuta antes de añadirlos.",
          "Las historias de deportistas son informativas: cada recuperación es distinta y no son una promesa de resultados ni de plazos.",
          "El asistente con IA puede equivocarse. No tomes decisiones sobre tu tratamiento basándote solo en sus respuestas.",
        ]}
      />
      <H>Cuándo contactar con un profesional</H>
      <P>
        Contacta hoy con tu equipo médico o con urgencias (112 en España) si notas dolor, calor, hinchazón o enrojecimiento en la pantorrilla; pie frío, pálido o sin
        sensibilidad; fiebre o una herida que supura; una rodilla que se bloquea; un dolor que va a más; o falta de aire o dolor en el pecho.
      </P>
      <P>
        Si te sientes muy desanimado o piensas en hacerte daño, habla con alguien de confianza y con un profesional. En España puedes llamar al 024 (atención a la
        conducta suicida) y al 112 si hay peligro inmediato.
      </P>
    </>
  );
}

function AvisoLegal() {
  return (
    <>
      <P>Última actualización: {LEGAL.updated}.</P>
      <H>Titular</H>
      <P>
        Este sitio web y aplicación, «Bisagra», es titularidad de {owner}. Contacto: {email}.
      </P>
      <H>Objeto y condiciones de uso</H>
      <P>
        Bisagra es un servicio gratuito de seguimiento personal de rehabilitación de rodilla. Al usarlo aceptas utilizarlo de forma lícita y responsable, bajo tu propio
        criterio y siguiendo siempre las indicaciones de tu equipo médico (consulta el Aviso médico).
      </P>
      <H>Responsabilidad</H>
      <P>
        El servicio se ofrece «tal cual», sin garantía de disponibilidad ni de ausencia de errores. El titular no se hace responsable de las decisiones que tomes basándote
        en la información de la app, ni de la pérdida de datos guardados en tu dispositivo: haz copias de seguridad desde Perfil.
      </P>
      <H>Propiedad intelectual</H>
      <P>
        El diseño, los textos y el código de Bisagra pertenecen a su titular, salvo los componentes de software libre que se utilizan con sus respectivas licencias. Los
        nombres de deportistas que aparecen en las historias se citan con fines meramente informativos y sus derechos pertenecen a sus titulares.
      </P>
      <H>Protección de datos</H>
      <P>El tratamiento de datos se explica en la Política de privacidad.</P>
      <H>Ley aplicable</H>
      <P>Este aviso se rige por la legislación española.</P>
    </>
  );
}

export default function LegalModal({ C, section, onSection, onClose }) {
  const closeRef = useRef(null);
  const bodyRef = useRef(null);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    closeRef.current && closeRef.current.focus();
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = 0;
  }, [section]);

  const Body = section === "aviso-medico" ? AvisoMedico : section === "aviso-legal" ? AvisoLegal : Privacidad;

  return (
    <div className="fixed inset-0 flex flex-col" style={{ zIndex: 70, background: C.paper, color: C.ink }} role="dialog" aria-modal="true" aria-label="Información legal">
      <div className="mx-auto w-full flex items-center justify-between px-4 pt-4 pb-2" style={{ maxWidth: "44rem" }}>
        <h2 className="font-display text-2xl">Información legal</h2>
        <button ref={closeRef} onClick={onClose} aria-label="Cerrar" className="p-2" style={{ background: C.card, border: `1px solid ${C.border}` }}>
          <X size={20} />
        </button>
      </div>
      <div className="mx-auto w-full px-4 pb-4 flex gap-2 flex-wrap" style={{ maxWidth: "44rem" }} role="tablist">
        {LEGAL_SECTIONS.map((s) => {
          const on = s.id === section;
          return (
            <button
              key={s.id}
              role="tab"
              aria-selected={on}
              onClick={() => onSection(s.id)}
              className="px-3 py-1.5 text-sm font-semibold rounded-full"
              style={{ background: on ? C.ink : "transparent", color: on ? "#fff" : C.ink, border: `1px solid ${on ? C.ink : C.border}` }}
            >
              {s.label}
            </button>
          );
        })}
      </div>
      <div ref={bodyRef} className="flex-1 overflow-y-auto px-4 pb-10">
        <div className="mx-auto" style={{ maxWidth: "44rem" }}>
          <Body />
        </div>
      </div>
    </div>
  );
}
