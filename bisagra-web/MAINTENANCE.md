# El equipo de mantenimiento de Bisagra

Todo lo de aquí es **gratis** y funciona con lo que ya tienes: GitHub y Vercel. Ninguna pieza puede cambiar la web sin que tú lo apruebes.

## Quién hace qué

| Rol | Qué hace | ¿Corre solo? | Dónde vive |
|---|---|---|---|
| **Vigilante** | Cada 6 horas comprueba que la web, la app instalable y el chat responden. Si algo falla, abre un aviso («La web tiene problemas») y lo cierra cuando se arregla. | Sí (GitHub Actions) | `.github/workflows/vigilante.yml` |
| **Constructor** | En cada cambio comprueba el contenido (`npm run check`), el chat y que la web compile. | Sí (GitHub Actions) | `.github/workflows/ci.yml` |
| **Mecánico** | Cada lunes propone actualizar librerías (seguridad y mejoras), como un cambio con vista previa. | Sí (Dependabot) | `.github/dependabot.yml` |
| **Revisor clínico** | Lee el contenido de salud y señala promesas, riesgos o datos sin fuente. No edita. | No: se pide en una sesión | `.claude/agents/revisor-clinico.md` |
| **Privacidad** | Revisa qué datos se guardan o se envían y si los textos de consentimiento son ciertos. No edita. | No: se pide en una sesión | `.claude/agents/privacidad.md` |
| **Producto** | Propone mejoras (máximo tres por ronda). No construye nada sin tu OK. | No: se pide en una sesión | `.claude/agents/producto.md` |
| **Claude (arreglos)** | Diagnostica un fallo o prepara una mejora en una rama. | No: necesita que abras una sesión | `CLAUDE.md` |

## Qué decide quién: Verde, Ámbar, Rojo

- 🟢 **Verde**: arreglo técnico que no se ve (librerías, errores, rendimiento). Si el Constructor pasa, puedes aceptarlo con un clic.
- 🟡 **Ámbar**: cualquier cosa que el usuario vea. Claude te pregunta con una frase y una captura; tú dices sí, no o cambia.
- 🔴 **Rojo**: contenido médico, privacidad, chat de IA, anuncios, pagos. Necesita tu OK **y** la revisión de un fisioterapeuta o traumatólogo (o de un especialista en protección de datos).

Ante la duda, sube de color.

## Activarlo (10 minutos, desde el ordenador)

1. Sube la carpeta a GitHub como la otra vez. Asegúrate de que se suben también las carpetas **ocultas** `.github` y `.claude` (en Mac: `Cmd+Mayús+.`; en Windows: Vista → Elementos ocultos). Si no se ven, GitHub no las tendrá.
2. En GitHub: **Settings → Secrets and variables → Actions → Variables → New repository variable**. Nombre `SITE_URL`, valor la dirección de tu web (por ejemplo `https://bisagra.vercel.app`, sin barra final).
3. **Settings → Code security** y activa **Dependabot alerts** y **Dependabot security updates**.
4. Pestaña **Actions**: si GitHub pide habilitarlas, pulsa el botón verde. Lanza «Vigilante» a mano una vez (**Run workflow**) para ver que sale en verde.
5. Opcional pero recomendable: **Settings → Branches → Add rule** sobre `main` con «Require status checks to pass» y marca el Constructor. Así nada que no compile llega a la web.

Cuando recibas un correo de GitHub («La web tiene problemas» o un cambio del Mecánico), no tienes que hacer nada técnico: abre una sesión con Claude, pega el aviso y di «arréglalo».

## Rutina semanal (5 minutos)

Pega esto en una sesión con el repositorio:

> Haz la ronda de mantenimiento de Bisagra: revisa los avisos abiertos del Vigilante, los cambios pendientes del Mecánico y el estado del Constructor. Resume en cinco líneas qué está bien, qué falla y qué cambios verdes puedo aceptar. Si tienes una mejora, propónla marcada 🟡 o 🔴 y espera mi respuesta.

## Una vez al mes

Pide al rol de Producto tres ideas y al Revisor clínico una pasada por `src/data/rehab.js`. Nada de eso se aplica sin tu respuesta.

## Lo que este equipo NO puede hacer (todavía)

- **Claude no se ejecuta solo entre conversaciones.** Lo que corre solo es GitHub (Vigilante, Constructor, Mecánico). Los arreglos y mejoras los prepara Claude cuando abres una sesión.
- **Arreglos automáticos con IA** (que un asistente abra el cambio sin que tú abras nada) requieren una clave de API de pago. Queda como fase 2, cuando haya ingresos.
- **Aceptar solos los cambios del Mecánico** es posible, pero solo con la protección de rama del paso 5. Hasta que no la actives, acepta tú.
- **GitHub puede pausar flujos programados** en repositorios sin actividad durante meses. Si el Vigilante deja de avisar, lánzalo a mano desde Actions.
- **El Vigilante solo ve lo que ve desde fuera.** No detecta, por ejemplo, un ejercicio mal descrito: eso es trabajo del Revisor clínico y de un profesional.
