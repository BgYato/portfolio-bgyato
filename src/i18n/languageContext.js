import { createContext, useContext } from "react";

export const LANGUAGES = ["es", "en"];

export const LanguageContext = createContext(null);

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage debe usarse dentro de <LanguageProvider>");
  return ctx;
}

// Idioma inicial: ?lang=en|es > preferencia guardada > idioma del navegador
export function detectInitialLanguage() {
  try {
    const param = new URLSearchParams(window.location.search).get("lang");
    if (LANGUAGES.includes(param)) return param;
  } catch {
    // window no disponible
  }

  try {
    const saved = localStorage.getItem("lang");
    if (LANGUAGES.includes(saved)) return saved;
  } catch {
    // almacenamiento no disponible
  }

  const browser = (navigator.language || "es").toLowerCase();
  return browser.startsWith("es") ? "es" : "en";
}
