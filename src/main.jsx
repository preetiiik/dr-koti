import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { LanguageProvider } from "./i18n/LanguageContext";
import "./index.css";

// On refresh, start at the hero instead of restoring the previous scroll position.
if (performance.getEntriesByType("navigation")[0]?.type === "reload") {
  if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
  if (window.location.hash) window.history.replaceState(null, "", window.location.pathname + window.location.search);
  window.scrollTo({ top: 0, behavior: "instant" });
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <LanguageProvider><App /></LanguageProvider>
  </React.StrictMode>
);
