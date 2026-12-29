import { useEffect, useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import { useLanguage } from "../i18n/languageContext";

const SECTIONS = ["home", "about", "skills", "projects", "experience", "cv", "contact"];

// Botones de "sección anterior / siguiente".
// El scroll en sí es nativo (rueda, touchpad, táctil y teclado) y el
// ajuste a cada sección lo hace CSS con scroll-snap (ver .section-snap).
function ScrollButtons({ hidden = false }) {
  const { t } = useLanguage();
  const [current, setCurrent] = useState("home");

  useEffect(() => {
    // Una línea horizontal en el centro de la pantalla: la sección que
    // la cruce es la actual, sin importar qué tan alta sea.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setCurrent(entry.target.id);
        });
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );

    const observed = new Set();
    const observeAvailable = () => {
      SECTIONS.forEach((id) => {
        const el = document.getElementById(id);
        if (el && !observed.has(el)) {
          observed.add(el);
          observer.observe(el);
        }
      });
      return observed.size === SECTIONS.length;
    };

    // Varias secciones cargan en diferido (lazy): observarlas cuando aparezcan
    let mutationObserver = null;
    if (!observeAvailable()) {
      mutationObserver = new MutationObserver(() => {
        if (observeAvailable()) mutationObserver.disconnect();
      });
      mutationObserver.observe(document.body, { childList: true, subtree: true });
    }

    return () => {
      observer.disconnect();
      mutationObserver?.disconnect();
    };
  }, []);

  const go = (direction) => {
    const idx = SECTIONS.indexOf(current) + (direction === "down" ? 1 : -1);
    const id = SECTIONS[idx];
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  if (hidden || current === "home") return null;

  const buttonClass =
    "p-3 bg-black/40 cursor-pointer text-white rounded-full hover:bg-cyan-500 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400";

  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 hidden lg:flex flex-col space-y-6 z-30">
      <button type="button" onClick={() => go("up")} className={buttonClass} aria-label={t("scroll.up")}>
        <FiChevronUp size={26} />
      </button>

      {current !== "contact" && (
        <button type="button" onClick={() => go("down")} className={buttonClass} aria-label={t("scroll.down")}>
          <FiChevronDown size={26} />
        </button>
      )}
    </div>
  );
}

export default ScrollButtons;
