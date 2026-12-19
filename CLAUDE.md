# Bisagra · instrucciones para Claude (y para cualquier ayudante)

Bisagra es una PWA de seguimiento de rehabilitación de rodilla (Vite + React + Tailwind, datos locales en IndexedDB, despliegue GitHub → Vercel). Su dueño es Ángel, que no programa: habla con él en español (tú), en lenguaje llano, sin jerga.

## Reglas de oro

1. **Nunca gastes dinero ni contrates servicios.** Todo lo que montes debe ser gratis. Si algo solo funciona de pago, propónlo y espera.
2. **Nada de cambios directos a `main`.** Todo va en una rama y un pull request con vista previa de Vercel. Ángel decide.
3. **Antes de cada cambio, ejecuta** `npm run check` y `npm run build`. Si fallan, no propongas el cambio.
4. **Los datos de los usuarios no salen del dispositivo** salvo el chat de IA con consentimiento. No añadas rastreadores, analítica ni scripts de terceros.
5. **Sin secretos en el repositorio.** La clave `ANTHROPIC_API_KEY` solo vive en Vercel.

## Protocolo Verde / Ámbar / Rojo

| Color | Qué es | Qué haces |
|---|---|---|
| 🟢 Verde | Arreglo técnico sin cambio visible: dependencias de parche/menor que compilan, errores de consola, rendimiento, erratas obvias en código | Abre PR con etiqueta verde. Puede aceptarse sin más aviso si el Constructor pasa. |
| 🟡 Ámbar | Cualquier cambio que el usuario vea: diseño, textos nuevos, función nueva, frase o historia nueva | Abre PR, **pregunta a Ángel** con una frase y una captura, y espera su OK. |
| 🔴 Rojo | Contenido médico (ejercicios, etapas, precauciones, señales de alarma), privacidad o consentimiento, `SYSTEM` del chat en `api/chat.js`, anuncios, pagos, analítica, cualquier envío de datos | Solo propones. Necesita OK de Ángel **y** revisión de un fisioterapeuta o traumatólogo (o de un especialista en protección de datos, según el caso). |

Ante la duda entre dos colores, usa el más alto.

## Cómo proponer un cambio

- Rama `mejora/<tema-corto>` o `arreglo/<tema-corto>`.
- Un solo asunto por PR. Descripción en dos frases con la plantilla de `.github/pull_request_template.md`.
- Explica cómo deshacerlo (normalmente, «Revert» en GitHub).
- Ángel contesta con «sí», «no» o «cambia X». No le pidas decisiones técnicas: ofrécele dos opciones con una recomendación.

## Contenido sanitario: límites que no se negocian

- Sin promesas de curación, plazos garantizados ni diagnósticos. Siempre «consulta a tu equipo».
- Ejercicios de riesgo (saltos, pliometría, carrera, agilidad, carga pesada) llevan `clearance: true` y una `caution`.
- No sustituyas fuentes ni cifras de `src/data/rehab.js` de memoria: si no puedes citar una fuente pública, no lo añadas.
- `scripts/check-data.mjs` rechaza frases prohibidas y datos incompletos; no lo debilites para que pase un cambio.

## Chat de IA (`api/chat.js`)

Mantén: comprobación de origen, límite de peticiones, topes de tamaño, `max_tokens`, interruptor `BISAGRA_CHAT_DISABLED=1` y el prompt de seguridad en español. Cualquier cambio ahí es 🔴.

## Mapa del código

- `src/Bisagra.jsx` interfaz principal · `src/Guide.jsx` guía por etapas · `src/Chat.jsx` asistente
- `src/data/rehab.js` etapas, ejercicios, precauciones · `src/data/stories.js` frases, historias, consejos
- `api/chat.js` función de Vercel · `scripts/check-data.mjs` validador de contenido
- `.github/workflows/ci.yml` (Constructor) y `vigilante.yml` (Vigilante) · `.github/dependabot.yml` (Mecánico)
- `MAINTENANCE.md` explica el equipo a Ángel; `.claude/agents/` contiene los roles.

## Roles (ver `.claude/agents/`)

Vigilante (diagnostica fallos), Revisor clínico (solo lee, revisa contenido médico), Privacidad (solo lee, revisa datos y consentimientos), Producto (solo propone ideas). Ninguno puede aprobar su propio trabajo en categoría 🔴.

## Límite honesto

Claude no se ejecuta solo entre conversaciones. Lo que corre solo son los workflows de GitHub y Dependabot. Para que Claude arregle o mejore algo, Ángel abre una sesión con este repositorio y pega el aviso del Vigilante o la rutina de `MAINTENANCE.md`.

## Información legal
- Textos en `src/Legal.jsx` (Privacidad, Aviso médico, Aviso legal); datos del titular en `src/legal.js` (nombre y correo, deben estar rellenos antes de compartir la web).
- Si cambia lo que se envía al chat (`api/chat.js` → `buildContext`), añade analítica, anuncios, cuentas o cookies, actualiza la Política de privacidad en el mismo cambio y la fecha en `legal.js`.
- Son textos orientativos redactados con ayuda de IA, no revisados por un abogado.

## Publicación y seguridad
- `PUBLICAR.md` lista los pasos manuales (tope de gasto de Anthropic, variables de Vercel, activar Analytics).
- `api/chat.js`: exige cabecera Origin de la propia web, limita tamaño, mensajes por IP (10 min y día) y total por hora. El tope real de gasto está en la consola de Anthropic.
- `vercel.json`: cabeceras de seguridad y `no-cache` para `sw.js`. Al cambiar archivos que se guardan en caché, sube el número de `CACHE` en `public/sw.js`.
- `vite.config.js` sustituye `__SITE_URL__` en `index.html` (imagen para compartir `public/og.png`).

## Avisos y modo ejemplo
- `src/Extras.jsx`: aviso de navegador interno (TikTok/Instagram…), consejo de instalación en iPhone, recordatorio de copia de seguridad y datos de ejemplo.
- El modo ejemplo vive solo en memoria (`demoRef` bloquea `persist`, fotos, exportar e importar). Si añades una nueva escritura en `window.storage`, protégela también con `demoRef.current`.
