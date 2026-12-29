const driveFileId = "1l3lfUfDmO29pRSzzaCnz9PcZBqsNyoZ6";

const cvPreviewUrl = `https://drive.google.com/file/d/${driveFileId}/preview`;
const cvDownloadUrl = `https://drive.google.com/uc?export=download&id=${driveFileId}`;

import { useLanguage } from "../i18n/languageContext";
import { useScrollReveal } from "../hooks/useScrollReveal";

function CV() {
  const { t } = useLanguage();
  const headerRef = useScrollReveal();
  const contentRef = useScrollReveal();
  return (
    <section
      id="cv"
      className="section-snap min-h-dvh flex flex-col items-center justify-center px-8 pt-24 pb-12"
    >
      <div ref={headerRef} className="sr text-center mb-8 lg:mb-12">
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-slate-800 dark:text-slate-100 tracking-tight transition-colors duration-300">
          {t("cv.titleA")} <span className="text-cyan-500">{t("cv.titleB")}</span>
        </h2>
        <div className="h-1 w-16 bg-cyan-500/20 mx-auto mt-4 rounded-full" />
      </div>

      <p className="text-slate-600 dark:text-slate-400 text-center max-w-2xl mb-12 transition-colors duration-300">
        {t("cv.text")}
      </p>

      <div ref={contentRef} className="sr grid md:grid-cols-2 gap-10 items-center w-full max-w-6xl" style={{ transitionDelay: "100ms" }}>
        <div className="flex flex-col space-y-4">
          <a
            href={cvPreviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-cyan-600 dark:bg-cyan-500 text-white dark:text-black font-semibold rounded-lg hover:bg-cyan-700 dark:hover:bg-cyan-400 transition text-center"
          >
            {t("cv.view")}
          </a>
          <a
            href={cvDownloadUrl}
            download
            className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-slate-800 dark:text-white font-semibold rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition text-center"
          >
            {t("cv.download")}
          </a>
        </div>

        <div className="hidden md:block w-full h-[500px] xl:h-[400px] bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-transparent rounded-lg overflow-hidden shadow-lg transition-colors duration-300">
          <iframe
            src={cvPreviewUrl}
            title={t("cv.preview")}
            loading="lazy"
            className="w-full h-full"
          ></iframe>
        </div>
      </div>
    </section>
  );
}

export default CV;
