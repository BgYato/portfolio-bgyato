import { useState } from "react";
import { useLanguage } from "../i18n/languageContext";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { experience } from "../utils/experienceData";

function ExperienceCard({ job, className = "" }) {
  const { t, tr } = useLanguage();
  const hasCurrent = job.roles.some((r) => r.current);

  return (
    <div
      className={`relative flex flex-col bg-white/70 dark:bg-slate-900/40 backdrop-blur-xl border border-slate-200 dark:border-slate-700/50 rounded-2xl p-5 md:p-6 shadow-lg transition-colors duration-300 hover:border-cyan-500/30 overflow-hidden ${className}`}
    >
      <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-cyan-500 to-blue-500 opacity-60" />

      <div className="mb-3">
        {hasCurrent && (
          <span className="inline-block mb-1.5 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest rounded-full bg-green-100 text-green-700 dark:bg-green-500/15 dark:text-green-400 border border-green-200 dark:border-green-500/30">
            {t("experience.current")}
          </span>
        )}
        <h3 className="text-lg md:text-xl font-bold text-slate-800 dark:text-white transition-colors duration-300">
          {job.company}
        </h3>
        {job.client && (
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {t("experience.client")} {job.client}
          </p>
        )}
      </div>

      <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-4 transition-colors duration-300">
        {tr(job.description)}
      </p>

      <div className="space-y-4 mt-auto">
        {job.roles.map((r, i) => (
          <div key={i} className={i > 0 ? "pt-3 border-t border-slate-200/50 dark:border-slate-700/30" : ""}>
            <div className="flex items-start justify-between gap-2 mb-1.5">
              <p className="text-cyan-600 dark:text-cyan-400 text-sm font-medium">
                {tr(r.role)}
              </p>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium shrink-0">
                {tr(r.period)}
              </span>
            </div>
            <ul className="space-y-1">
              {tr(r.highlights).map((h, j) => (
                <li key={j} className="flex items-start group/li">
                  <div className="mt-1.5 mr-2 w-1 h-1 rounded-full bg-cyan-500 shrink-0 group-hover/li:scale-150 transition-transform" />
                  <span className="text-slate-600 dark:text-slate-400 text-xs leading-snug group-hover/li:text-slate-800 dark:group-hover/li:text-slate-200 transition-colors">
                    {h}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function Experience() {
  const { t } = useLanguage();
  const headerRef = useScrollReveal();
  const contentRef = useScrollReveal();
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section
      id="experience"
      className="section-snap min-h-dvh flex flex-col items-center justify-center px-4 md:px-8 pt-24 pb-12 relative overflow-x-clip"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div ref={headerRef} className="sr text-center mb-6 md:mb-10">
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-slate-800 dark:text-slate-100 tracking-tight transition-colors duration-300">
          {t("experience.titleA")}{" "}
          <span className="text-cyan-500">{t("experience.titleB")}</span>
        </h2>
        <div className="h-1 w-16 bg-cyan-500/20 mx-auto mt-4 rounded-full" />
      </div>

      {/* Mobile: tabs */}
      <div ref={contentRef} className="sr md:hidden w-full max-w-lg">
        <div className="flex gap-2 mb-3">
          {experience.map((job, i) => (
            <button
              key={job.company}
              type="button"
              onClick={() => setActiveTab(i)}
              className={`flex-1 px-3 py-1.5 rounded-full border text-xs font-semibold transition-colors duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/60 ${
                i === activeTab
                  ? "bg-cyan-500/10 border-cyan-500/40 text-cyan-700 dark:text-cyan-400"
                  : "bg-gray-100 dark:bg-slate-800/30 border-gray-200 dark:border-slate-800/40 text-slate-600 dark:text-slate-400"
              }`}
            >
              {job.company}
            </button>
          ))}
        </div>
        <ExperienceCard key={activeTab} job={experience[activeTab]} />
      </div>

      {/* Desktop: grid */}
      <div className="hidden md:grid md:grid-cols-2 gap-4 md:gap-6 w-full max-w-5xl">
        {experience.map((job, i) => (
          <ExperienceCard key={job.company} job={job} />
        ))}
      </div>
    </section>
  );
}

export default Experience;
