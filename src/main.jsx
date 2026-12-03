import React from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/manrope";
import "@fontsource-variable/dm-sans";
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
