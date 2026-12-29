import { FaReact, FaJava, FaNodeJs, FaPython } from "react-icons/fa";
import { SiSpringboot, SiMysql } from "react-icons/si";
import { useLanguage } from "../i18n/languageContext";
import { useScrollReveal } from "../hooks/useScrollReveal";

const education = [
  {
    title: { es: "Ingenier\u00eda de Sistemas", en: "Systems Engineering" },
    place: "CUN",
    period: { es: "2025 - Actualidad", en: "2025 - Present" },
    current: true,
  },
  {
    title: { es: "T\u00e9cnico Profesional en ADSO", en: "Professional Technician in ADSO" },
    place: "SENA",
    period: "2024",
  },
  {
    title: { es: "Tecn\u00f3logo en ADSO", en: "Software Development Technologist" },
    place: "SENA",
    period: "2022",
  },
];

const events = ["WorldSkills 2023", "SENASoft 2023"];

function About() {
  const { t, tr } = useLanguage();
  const headerRef = useScrollReveal();
  const contentRef = useScrollReveal();
  return (
    <section id="about" className="section-snap relative transition-colors duration-300 min-h-dvh flex flex-col items-center justify-center px-8 md:px-16 pt-24 pb-12 overflow-x-clip">
      <div ref={headerRef} className="sr text-center mb-10 md:mb-16">
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-slate-800 dark:text-slate-100 tracking-tight transition-colors duration-300">
          {t("about.titleA")} <span className="text-cyan-500">{t("about.titleB")}</span>
        </h2>
        <div className="h-1 w-16 bg-cyan-500/20 mx-auto mt-4 rounded-full" />
      </div>
      {/* Iconos flotantes */}
      <div className="floating-icons">
        <FaReact className="icon react text-cyan-600 dark:text-cyan-400" />
        <FaJava className="icon java text-cyan-600 dark:text-cyan-400" />
        <FaNodeJs className="icon node text-cyan-600 dark:text-cyan-400" />
        <FaPython className="icon python text-cyan-600 dark:text-cyan-400" />
        <SiSpringboot className="icon spring text-cyan-600 dark:text-cyan-400" />
        <SiMysql className="icon mysql text-cyan-600 dark:text-cyan-400" />
      </div>

      {/* Contenido */}
      <div ref={contentRef} className="sr z-10 max-w-[800px] bg-white/70 dark:bg-slate-800/60 border border-cyan-500/20 backdrop-blur-md rounded-2xl p-8 md:p-10 text-center text-slate-700 dark:text-gray-300 shadow-[0_0_15px_rgba(34,211,238,0.1)] transition-colors duration-300" style={{ transitionDelay: "120ms" }}>
        <p className="text-lg leading-relaxed mb-6">
          {t("about.p1")}
        </p>
        <p className="text-lg leading-relaxed mb-6">
          {t("about.p2Start")}{" "}
          <span className="text-cyan-600 dark:text-cyan-500 font-bold">Java (Spring Boot)</span>,{" "}
          <span className="text-cyan-600 dark:text-cyan-500 font-bold">React</span> {t("about.and")}{" "}
          <span className="text-cyan-600 dark:text-cyan-500 font-bold">Node.js</span>{t("about.p2End")}
        </p>

        <blockquote className="hidden md:block mt-8 italic text-cyan-800 dark:text-blue-300 border-l-4 border-cyan-400 pl-4 text-left">
          {"\u201cPrograms must be written for people to read, and only incidentally for machines to execute.\u201d"}
          <a href="https://en.wikipedia.org/wiki/Hal_Abelson" target="_blank" rel="noopener noreferrer" className="block mt-2 text-cyan-600 dark:text-sky-400 text-sm font-medium hover:underline"><span>{"\u2013 Harold Abelson"}</span></a>
        </blockquote>

        <div className="hidden md:block mt-6 pt-5 border-t border-cyan-500/10">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-500 shrink-0">
              {t("about.eduTitle")}
            </span>
            {education.map((item, i) => (
              <span key={i} className="text-xs text-slate-600 dark:text-slate-400 transition-colors duration-300">
                <span className="font-medium text-slate-800 dark:text-slate-200">{tr(item.title)}</span>
                {" \u00b7 "}{item.place} ({tr(item.period)})
                {item.current && (
                  <span className="ml-1 text-[10px] font-semibold text-green-600 dark:text-green-400">{t("about.current")}</span>
                )}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 mt-3">
            <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-500 shrink-0">
              {t("about.eventsLabel")}
            </span>
            {events.map((e) => (
              <span
                key={e}
                className="px-2 py-0.5 text-[11px] rounded-full border bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-500/10 dark:text-cyan-400 dark:border-cyan-500/20"
              >
                {e}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
