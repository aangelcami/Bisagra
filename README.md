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
├── public/                 Iconos, manifest y service worker (modo instalable y sin conexión)
└── src/
    ├── main.jsx            Arranque de la app
    ├── storage.js          Almacenamiento local (IndexedDB)
    ├── Bisagra.jsx         Toda la interfaz y la lógica
    └── index.css           Base de Tailwind
```
