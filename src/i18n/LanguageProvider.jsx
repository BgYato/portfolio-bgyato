import { useCallback, useEffect, useMemo, useState } from "react";
import { translations } from "./translations";
import { LanguageContext, detectInitialLanguage } from "./languageContext";

function LanguageProvider({ children }) {
  const [lang, setLang] = useState(detectInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = lang === "es" ? "es-CO" : "en";
    try {
      localStorage.setItem("lang", lang);
    } catch {
      // almacenamiento no disponible
    }
  }, [lang]);

  const toggleLang = useCallback(
    () => setLang((prev) => (prev === "es" ? "en" : "es")),
    []
  );

  // t("hero.contact") -> texto de la clave en el idioma actual
  const t = useCallback(
    (key) =>
      key
        .split(".")
        .reduce((obj, part) => obj?.[part], translations[lang]) ?? key,
    [lang]
  );

  // tr({ es, en }) -> valor bilingüe de los archivos de datos
  const tr = useCallback(
    (value) =>
      value && typeof value === "object" && !Array.isArray(value) && "es" in value
        ? value[lang]
        : value,
    [lang]
  );

  const value = useMemo(
    () => ({ lang, setLang, toggleLang, t, tr }),
    [lang, toggleLang, t, tr]
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export default LanguageProvider;
