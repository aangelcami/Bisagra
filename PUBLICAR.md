# Lista para publicar Bisagra (lo que NO se hace en los archivos)

1. **Rellena `src/legal.js`** con tu nombre y un correo de contacto.
2. **Tope de gasto de la IA**: en console.anthropic.com → Settings → Limits, pon un límite mensual bajo (por ejemplo 5 €).
3. **Variables en Vercel** (Project → Settings → Environment Variables): `ANTHROPIC_API_KEY` (obligatoria). Opcionales: `BISAGRA_MODEL`, `BISAGRA_MAX_PER_DAY` (por defecto 60 mensajes por persona y día), `BISAGRA_MAX_PER_HOUR` (por defecto 400 en total por hora), `BISAGRA_CHAT_DISABLED=1` para apagar el chat.
4. **Estadísticas de visitas**: Vercel → tu proyecto → pestaña Analytics → Enable (gratis en Hobby). Si no las activas, borra del punto "Qué NO hace Bisagra" de la Política de privacidad la línea de Vercel Web Analytics (`src/Legal.jsx`).
5. **Imagen al compartir**: se genera sola con la dirección que Vercel da al proyecto. Si pones dominio propio, añade la variable `VITE_SITE_URL` con `https://tudominio.es`.
6. Prueba con 5-10 personas antes de difundirlo.
