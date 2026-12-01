import { useCallback, useEffect, useRef, useState } from "react";
import { FaTimes, FaGithub, FaExternalLinkAlt, FaLock, FaChevronDown, FaChevronUp } from "react-icons/fa";
import { projects } from "../utils/projectsData";
import { useLanguage } from "../i18n/languageContext";

const HASH_PREFIX = "#proyecto-";
const findBySlugInHash = () =>
  window.location.hash.startsWith(HASH_PREFIX)
    ? projects.find((p) => p.slug === window.location.hash.slice(HASH_PREFIX.length)) ?? null
    : null;

function ProjectCard({ project, onOpen }) {
  const { t, tr } = useLanguage();
  const visibleTech = project.tech.slice(0, 3);
  const extra = project.tech.length - visibleTech.length;

  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      className="group text-left w-full flex sm:flex-col overflow-hidden rounded-xl border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-gray-800/40 backdrop-blur-md hover:border-cyan-500/50 dark:hover:border-cyan-400/40 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/60 animate-fadeIn"
      aria-label={`${t("projects.details")}: ${project.title}`}
    >
      <div className="relative shrink-0 w-24 sm:w-full aspect-square sm:aspect-[16/9] overflow-hidden bg-slate-100 dark:bg-slate-900/60">
        <img
          src={project.image}
          alt=""
          loading="lazy"
          decoding="async"
          className={`w-full h-full ${project.imageFit === "contain" ? "object-contain" : "object-cover"} transition-transform duration-500 group-hover:scale-105`}
        />
        {project.featured && (
          <span className="hidden sm:inline absolute top-2 left-2 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded-full bg-cyan-500 text-black">
            {t("projects.featured")}
          </span>
        )}
      </div>

      <div className="flex-1 min-w-0 p-3 sm:p-4 flex flex-col gap-1.5 sm:gap-2">
        <h3 className="text-sm sm:text-base font-bold text-slate-800 dark:text-white truncate">
          {project.title}
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-gray-400 line-clamp-2 leading-snug">
          {tr(project.summary)}
        </p>
        <div className="flex flex-wrap items-center gap-1.5 mt-auto pt-1">
          {visibleTech.map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 text-[10px] rounded border bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-500/10 dark:text-cyan-400 dark:border-cyan-500/20"
            >
              {tech}
            </span>
          ))}
          {extra > 0 && (
            <span className="text-[10px] text-slate-500">+{extra}</span>
          )}
        </div>
      </div>
    </button>
  );
}

function ProjectDrawer({ project, onClose }) {
  const { t, tr } = useLanguage();
  const closeRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      // Mantener el foco dentro del panel
      if (e.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll("a[href], button");
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      previousFocus?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[60] flex justify-end items-end sm:items-stretch">
      <div
        className="absolute inset-0 bg-black/40 animate-fadeIn"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-drawer-title"
        className="drawer-panel relative w-full sm:w-[440px] max-h-[85dvh] sm:max-h-none sm:h-full overflow-y-auto bg-white dark:bg-gray-900 border-t sm:border-t-0 sm:border-l border-gray-200 dark:border-white/10 rounded-t-2xl sm:rounded-none shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 py-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur border-b border-gray-100 dark:border-white/5">
          <h3
            id="project-drawer-title"
            className="text-lg font-bold text-slate-800 dark:text-white truncate"
          >
            {project.title}
          </h3>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t("projects.close")}
            className="shrink-0 p-2 rounded-full text-slate-500 hover:text-slate-900 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-800 transition cursor-pointer"
          >
            <FaTimes />
          </button>
        </div>

        <div className="aspect-[16/9] bg-slate-100 dark:bg-slate-950/60">
          <img
            src={project.image}
            alt={project.title}
            decoding="async"
            className={`w-full h-full ${project.imageFit === "contain" ? "object-contain" : "object-cover"}`}
          />
        </div>

        <div className="p-5 space-y-6">
          <section>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-2">
              {t("projects.about")}
            </h4>
            <p className="text-slate-700 dark:text-gray-300 leading-relaxed">
              {tr(project.description)}
            </p>
          </section>

          <section>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-2">
              {t("projects.tech")}
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 text-xs rounded-full border bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-500/10 dark:text-cyan-400 dark:border-cyan-500/20"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            {project.github ? (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-semibold bg-slate-900 text-white hover:bg-slate-700 dark:bg-white dark:text-black dark:hover:bg-cyan-400 transition"
              >
                <FaGithub /> {t("projects.github")}
              </a>
            ) : (
              <span className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm text-slate-500 border border-dashed border-slate-300 dark:border-slate-700">
                <FaLock size={12} /> {t("projects.privateRepo")}
              </span>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-semibold border border-cyan-600 text-cyan-700 hover:bg-cyan-50 dark:border-cyan-500 dark:text-cyan-400 dark:hover:bg-cyan-500 dark:hover:text-black transition"
              >
                <FaExternalLinkAlt size={12} /> {t("projects.demo")}
              </a>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
}

function Projects() {
  const { t } = useLanguage();
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState(findBySlugInHash);
  // true si el panel se abrió con un clic (hay una entrada en el historial)
  const openedHereRef = useRef(false);

  // El detalle vive en la URL (#proyecto-slug): se puede compartir
  // y el botón "atrás" del navegador lo cierra.
  useEffect(() => {
    const onHashChange = () => {
      const project = findBySlugInHash();
      if (!project) openedHereRef.current = false;
      setSelected(project);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  // Si se entra con un enlace directo a un proyecto, mostrar la sección
  useEffect(() => {
    if (findBySlugInHash()) {
      document.getElementById("projects")?.scrollIntoView();
    }
  }, []);

  const openProject = (project) => {
    openedHereRef.current = true;
    window.location.hash = `${HASH_PREFIX.slice(1)}${project.slug}`;
  };

  const closeProject = useCallback(() => {
    if (openedHereRef.current) {
      openedHereRef.current = false;
      window.history.back(); // dispara hashchange y cierra el panel
      return;
    }
    // Llegó con enlace directo: limpiar el hash sin mover la página
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
    setSelected(null);
  }, []);

  const featured = projects.filter((p) => p.featured);
  const visible = showAll ? projects : featured;

  return (
    <section
      id="projects"
      className="section-snap min-h-dvh flex flex-col items-center justify-center px-6 md:px-8 pt-24 pb-12"
    >
      <div className="text-center mb-6 md:mb-10">
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-slate-800 dark:text-slate-100 tracking-tight transition-colors duration-300">
          {t("projects.titleA")} <span className="text-cyan-500">{t("projects.titleB")}</span>
        </h2>
        <div className="h-1 w-16 bg-cyan-500/20 mx-auto mt-4 rounded-full" />
      </div>

      <p className="text-slate-600 dark:text-slate-400 text-center max-w-2xl mb-8 md:mb-10 hidden md:block transition-colors duration-300">
        {t("projects.subtitle")}
      </p>

      <div className="w-full max-w-5xl grid gap-3 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <ProjectCard key={project.slug} project={project} onOpen={openProject} />
        ))}
      </div>

      {projects.length > featured.length && (
        <button
          type="button"
          onClick={() => {
            if (showAll) document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
            setShowAll((v) => !v);
          }}
          aria-expanded={showAll}
          className="mt-6 md:mt-8 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border border-slate-300 dark:border-gray-600 text-slate-700 dark:text-gray-300 hover:border-cyan-500 hover:text-cyan-600 dark:hover:text-cyan-400 transition cursor-pointer"
        >
          {showAll ? (
            <>
              {t("projects.showLess")} <FaChevronUp size={12} />
            </>
          ) : (
            <>
              {t("projects.showAll")} ({projects.length}) <FaChevronDown size={12} />
            </>
          )}
        </button>
      )}

      {selected && <ProjectDrawer project={selected} onClose={closeProject} />}
    </section>
  );
}

export default Projects;
