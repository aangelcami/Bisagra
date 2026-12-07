# Bisagra

Web para seguir la recuperación de una lesión de rodilla: flexión, dolor, hinchazón, ejercicios, fotos y resumen para tu equipo médico.

- Funciona en el navegador del móvil y del ordenador.
- Se puede instalar como app desde el navegador (icono en la pantalla de inicio) y abrir sin conexión.
- Los datos y las fotos se guardan **solo en el dispositivo** de cada persona. No hay servidor ni cuentas.

---

## Publicarla gratis (sin saber programar)

No hace falta instalar nada en tu ordenador. El servicio de alojamiento compila la web por ti.

### 1. Sube la carpeta a GitHub

1. Crea una cuenta en <https://github.com> si no tienes.
2. Pulsa **New repository**, ponle el nombre `bisagra` y créalo (puede ser privado).
3. En la página del repositorio vacío, pulsa **uploading an existing file**.
4. Descomprime `bisagra-web.zip` y arrastra **el contenido de la carpeta** (no la carpeta en sí: tienen que verse `package.json`, `index.html`, `src`, `public`…).
5. Pulsa **Commit changes**.

### 2. Conéctala a un servicio de alojamiento

Cualquiera de estos tres funciona y tiene plan gratuito. Revisa sus condiciones de uso antes de publicar para el público.

**Vercel** (<https://vercel.com>)
1. Entra con tu cuenta de GitHub.
2. **Add New → Project** y elige el repositorio `bisagra`.
3. Vercel detecta Vite solo. Pulsa **Deploy**.

**Netlify** (<https://netlify.com>)
1. Entra con GitHub, **Add new site → Import an existing project**.
2. Elige el repositorio. Comando de compilación: `npm run build`. Carpeta de publicación: `dist`.
3. **Deploy**.

**Cloudflare Pages** (<https://pages.cloudflare.com>)
1. **Create a project → Connect to Git**, elige el repositorio.
2. Framework: Vite. Comando: `npm run build`. Carpeta de salida: `dist`.
3. **Save and Deploy**.

En uno o dos minutos tendrás una dirección web tipo `bisagra.vercel.app`. Esa es la que compartes.

### 3. Dominio propio (opcional)

Puedes comprar un dominio (por ejemplo `bisagra.app`) y enlazarlo desde los ajustes del servicio de alojamiento.

---

## Activar el asistente de IA (opcional)

La pestaña **Asistente** es un chat con Claude. Funciona sin tocar código, pero necesita una clave:

1. Crea una cuenta en https://console.anthropic.com y genera una **clave de API** (Settings → API keys). Es de pago por uso.
2. **Antes de nada, pon un límite de gasto mensual** en la consola (Settings → Limits). Es la protección real contra gastos inesperados.
3. En Vercel: tu proyecto → **Settings → Environment Variables** → añade `ANTHROPIC_API_KEY` con tu clave (marca Production, Preview y Development).
4. Vuelve a desplegar (Deployments → ⋯ → Redeploy). Listo: el chat responde.

Variables opcionales:

- `BISAGRA_MODEL`: por defecto `claude-haiku-5-5` (rápido y barato). Para respuestas más cuidadas, `claude-sonnet-5-5`.
- `BISAGRA_CHAT_DISABLED`: ponla a `1` para apagar el chat al instante sin tocar el código.

Notas:

- La clave vive solo en el servidor (`api/chat.js`); nunca llega al navegador.
- La función limita el tamaño de los mensajes, el número de preguntas por IP y solo acepta peticiones de tu propia web. Aun así, el límite de gasto de la consola es lo que de verdad te protege.
- Sin clave, la pestaña muestra un aviso amable y el resto de la app funciona igual.
- En local (`npm run dev`) el chat no funciona porque `/api` solo existe en Vercel. Para probarlo en local: `npx vercel dev`.
- **Privacidad:** los mensajes del chat (y, si el usuario lo permite, su lesión, etapa y últimos registros) pasan por tu servidor y por Anthropic. Las fotos no se envían nunca. La conversación se guarda solo en el dispositivo. La app lo explica antes del primer uso; si abres la web al público, añade tu política de privacidad.
- Para publicar en tiendas (App Store), una función de IA con datos de salud exige revisar con cuidado el texto de privacidad y evitar promesas médicas.

## Contenido médico

La **Guía por etapas** (Rutina → Guía por etapas) resume protocolos públicos (HSS, Sanford Health, literatura sobre tendinopatía rotuliana). Es orientativa y está redactada con cautela: indica qué ejercicios requieren visto bueno, qué evitar según la lesión y cuáles son las señales de alarma. Antes de abrir la web al público, conviene que la revise un fisioterapeuta o traumatólogo. Los textos están en `src/data/rehab.js`; las historias de deportistas, frases y consejos, en `src/data/stories.js`.

## Mantenimiento

Hay un «equipo» gratuito que vigila la web, comprueba cada cambio y propone actualizaciones: ver [`MAINTENANCE.md`](MAINTENANCE.md). Para activarlo, sube también las carpetas ocultas `.github` y `.claude` y crea en GitHub la variable `SITE_URL` (Settings → Secrets and variables → Actions → Variables). En local, `npm run check` valida el contenido (ejercicios, historias, frases).

## Si algo falla al compilar

Abre el registro del despliegue (**Deployments → el último → Build logs**), copia el error y pégalo en tu conversación con Claude.

## Probarla en tu ordenador (opcional)

Necesitas [Node.js](https://nodejs.org) instalado.

```bash
npm install
npm run dev
```

Se abre en `http://localhost:5173`.

Para generar la versión final: `npm run build` (queda en la carpeta `dist`).

---

## Cosas importantes antes de abrirla al público

- **Los datos no se sincronizan entre dispositivos.** Quien use Bisagra en el móvil y en el ordenador tendrá dos historiales distintos. La copia de seguridad (Perfil → Exportar datos) sirve para pasar los datos de uno a otro.
- **Borrar los datos del navegador borra el historial.** Safari en iPhone también puede limpiar los datos de webs que llevan días sin abrirse; instalarla en la pantalla de inicio lo reduce. Conviene recordar a los usuarios que hagan copias de seguridad.
- **App de salud.** Bisagra no diagnostica ni prescribe: los rangos y ejercicios los introduce cada persona según lo que le indique su equipo médico. Mantén ese aviso visible. Si la abres al público, añade una página con una política de privacidad sencilla (qué datos se guardan y dónde) y consulta con alguien que sepa de protección de datos y de las condiciones de la App Store antes de publicar allí.
- **Fuentes.** Las tipografías van incluidas en el proyecto (no se cargan desde Google), lo que evita enviar datos de los usuarios a terceros y permite usar la app sin conexión.

## Siguiente paso: App Store y Google Play

Este mismo proyecto se puede envolver con [Capacitor](https://capacitorjs.com) para generar las apps de iOS y Android sin reescribir nada. Requiere una cuenta de Apple Developer de pago y un Mac con Xcode para iOS.

---

## Estructura

```
bisagra-web/
├── index.html              Página base
├── package.json            Dependencias y comandos
├── vite.config.js          Configuración de compilación
├── tailwind.config.js      Estilos
├── api/chat.js             Función de Vercel que conecta con Claude (chat)
├── CLAUDE.md               Reglas para Claude y protocolo Verde/Ámbar/Rojo
├── MAINTENANCE.md          Cómo funciona el equipo de mantenimiento
├── scripts/check-data.mjs  Validador del contenido (npm run check)
├── .github/                Comprobaciones automáticas, vigilante, Dependabot, plantillas
├── .claude/agents/         Roles: vigilante, revisor clínico, privacidad, producto
├── public/                 Iconos, manifest y service worker (modo instalable y sin conexión)
└── src/
    ├── main.jsx            Arranque de la app
    ├── storage.js          Almacenamiento local (IndexedDB)
    ├── Bisagra.jsx         Interfaz principal y lógica
    ├── Guide.jsx           Guía de ejercicios por etapas
    ├── Chat.jsx            Pestaña del asistente de IA
    ├── data/rehab.js       Etapas, ejercicios y precauciones por lesión
    ├── data/stories.js     Frases, historias de deportistas y consejos diarios
    └── index.css           Base de Tailwind
```
