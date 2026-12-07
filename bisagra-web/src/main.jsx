import React from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/barlow/400.css";
import "@fontsource/barlow/500.css";
import "@fontsource/barlow/600.css";
import "@fontsource/barlow-condensed/600-italic.css";
import "@fontsource/barlow-condensed/700-italic.css";
import "./index.css";
import { installStorage } from "./storage.js";
import Bisagra from "./Bisagra.jsx";

installStorage();

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Bisagra />
  </React.StrictMode>
);

// Registro del service worker (permite instalar la app y usarla sin conexión).
if (import.meta.env.PROD && "serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  });
}
