import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Pone la dirección completa de la web en las metaetiquetas para compartir (imagen de portada).
// Usa VITE_SITE_URL si la defines (por ejemplo, tu dominio propio) o, si no, la dirección que Vercel da al proyecto.
function siteUrl() {
  const raw = process.env.VITE_SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || "";
  if (!raw) return "";
  return (raw.startsWith("http") ? raw : `https://${raw}`).replace(/\/$/, "");
}

const siteUrlPlugin = () => ({
  name: "bisagra-site-url",
  transformIndexHtml: (html) => html.replaceAll("__SITE_URL__", siteUrl()),
});

export default defineConfig({
  plugins: [react(), siteUrlPlugin()],
});
