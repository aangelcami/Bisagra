## Qué cambia y por qué
<!-- Una o dos frases, en cristiano. -->

## Categoría (marca una)
- [ ] 🟢 Verde: arreglo técnico sin cambios visibles (dependencias, errores, rendimiento)
- [ ] 🟡 Ámbar: cambio visible o nueva función (necesita el OK de Ángel)
- [ ] 🔴 Rojo: contenido médico, privacidad/consentimiento, chat de IA, anuncios o pagos (necesita OK de Ángel y revisión de un profesional)

## Comprobaciones
- [ ] `npm run check` y `npm run build` pasan (lo hace el «Constructor» solo)
- [ ] Probado en móvil y en escritorio en la vista previa de Vercel
- [ ] No añade scripts de terceros, rastreadores ni envío de datos nuevos (si lo hace: es rojo)
- [ ] Si toca ejercicios, historias o textos de salud: sin promesas de curación y con aviso de «consulta a tu equipo»
- [ ] Si toca el chat: se mantienen las reglas de seguridad del `SYSTEM` de `api/chat.js`

## Cómo deshacerlo
<!-- Normalmente: «Revert» de este cambio en GitHub. -->
