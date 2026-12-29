import { useState, useEffect } from "react";
import { FaBars, FaTimes, FaSun, FaMoon, FaRegSnowflake } from "react-icons/fa";
import ChristmasLights from "./christmas/ChristmasLights";
import { useLanguage } from "../i18n/languageContext";

const SECTION_IDS = ["home", "about", "skills", "projects", "experience", "cv", "contact"];

function Navbar({ isDarkMode, toggleTheme, isXmas, xmasEnabled, toggleXmas }) {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { lang, toggleLang, t } = useLanguage();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );

    const observed = new Set();
    const observeAll = () => {
      SECTION_IDS.forEach((id) => {
        const el = document.getElementById(id);
        if (el && !observed.has(el)) {
          observed.add(el);
          observer.observe(el);
        }
      });
      return observed.size === SECTION_IDS.length;
    };

    let mo = null;
    if (!observeAll()) {
      mo = new MutationObserver(() => {
        if (observeAll()) mo.disconnect();
      });
      mo.observe(document.body, { childList: true, subtree: true });
    }

    return () => {
      observer.disconnect();
      mo?.disconnect();
    };
  }, []);

  const links = ["home", "about", "skills", "projects", "experience", "cv", "contact"].map(
    (id) => ({ href: `#${id}`, label: t(`nav.${id}`) })
  );

  const langButton = (
    <button
      type="button"
      onClick={toggleLang}
      className="cursor-pointer px-2.5 py-1 rounded-full border border-slate-300 dark:border-gray-600 text-xs font-bold tracking-wide text-slate-700 dark:text-gray-200 hover:border-cyan-500 hover:text-cyan-600 dark:hover:text-cyan-400 transition"
      aria-label={t("nav.switchLang")}
      title={t("nav.switchLang")}
    >
      {lang === "es" ? "EN" : "ES"}
    </button>
  );

  const xmasButton = isXmas && (
    <button
      onClick={toggleXmas}
      className="cursor-pointer p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition text-xl"
      aria-label={xmasEnabled ? t("nav.xmasOff") : t("nav.xmasOn")}
      title={xmasEnabled ? t("nav.xmasOff") : t("nav.xmasOn")}
    >
      <FaRegSnowflake
        className={xmasEnabled ? "text-sky-500 dark:text-sky-300" : "text-slate-400 dark:text-gray-500"}
      />
    </button>
  );

  return (
    <nav className="fixed top-0 left-0 w-full bg-white/80 dark:bg-black/30 backdrop-blur-md z-50 transition-colors duration-300 border-b border-gray-200 dark:border-transparent">
      <div className="max-w-6xl mx-auto px-4 flex justify-between items-center py-4">
        <div className="text-cyan-600 dark:text-cyan-400 font-bold text-lg sm:text-xl relative z-50 truncate">
          {t("nav.brand")}
        </div>

        {/* Enlaces de Navegación */}
        <div className="hidden lg:flex items-center space-x-4 lg:space-x-6">
          <ul className="flex space-x-6 lg:space-x-8 text-base lg:text-lg font-medium">
            {links.map((link, i) => {
              const isActive = link.href === `#${activeSection}`;
              return (
                <li key={i}>
                  <a
                    href={link.href}
                    className={`relative pb-1 transition-colors duration-200 ${
                      isActive
                        ? "text-cyan-600 dark:text-cyan-400"
                        : "text-slate-700 hover:text-cyan-600 dark:text-gray-200 dark:hover:text-cyan-400"
                    }`}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                    <span
                      className={`absolute left-0 -bottom-0.5 h-0.5 bg-cyan-500 rounded-full transition-all duration-300 ${
                        isActive ? "w-full" : "w-0"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
          
          {langButton}
          {xmasButton}
          <button
            onClick={toggleTheme}
            className="cursor-pointer p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition"
            aria-label={t("nav.toggleTheme")}
          >
            {isDarkMode ? <FaSun className="text-yellow-400 text-xl" /> : <FaMoon className="text-slate-600 text-xl" />}
          </button>
        </div>

        {/* Controles para Móvil */}
        <div className="lg:hidden flex items-center space-x-2 relative z-50">
          {langButton}
          {xmasButton}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition text-xl"
            aria-label={t("nav.toggleTheme")}
          >
            {isDarkMode ? <FaSun className="text-yellow-400" /> : <FaMoon className="text-slate-600" />}
          </button>
          
          <button
            type="button"
            className="text-2xl text-slate-800 dark:text-white"
            onClick={() => setOpen(!open)}
            aria-label={open ? t("nav.closeMenu") : t("nav.openMenu")}
            aria-expanded={open}
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {isXmas && xmasEnabled && !open && <ChristmasLights />}

      {/* Menú Móvil */}
      {open && (
        <div className="lg:hidden bg-white/95 dark:bg-black/95 backdrop-blur-xl absolute top-0 left-0 w-full h-dvh flex flex-col justify-center items-center space-y-6 text-2xl transition-colors duration-300">
          {links.map((link, i) => {
            const isActive = link.href === `#${activeSection}`;
            return (
              <a
                key={i}
                href={link.href}
                className={`transition font-medium ${
                  isActive
                    ? "text-cyan-600 dark:text-cyan-400"
                    : "text-slate-800 dark:text-gray-200 hover:text-cyan-600 dark:hover:text-cyan-400"
                }`}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            );
          })}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
