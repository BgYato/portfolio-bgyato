/**
 * Avisos de visitas: le cuenta a un buzón propio (Cloudflare Worker) cuando alguien abre
 * el portafolio o hace clic en el CV o en un contacto. El buzón no recibe la IP en el
 * cuerpo (Cloudflare da ciudad y país) y solo acepta este dominio.
 *
 * - Una visita por sesión del navegador (igual que el contador de visitas).
 * - Abre bgyato.com/?yo una vez en tus navegadores: tus visitas quedan marcadas y no te avisan.
 * - En localhost no envía nada.
 */

const ENDPOINT = import.meta.env.VITE_VISITS_URL || "https://bgyato-visitas.bgyato-visitas.workers.dev/visit";
const SESSION_KEY = "bgyato.visit.sent";
const VISITOR_KEY = "bgyato.visitor";
const ME_KEY = "bgyato.me";

const LINKS = [
  [/drive\.google\.com\/uc\?export=download/, "cv_download"],
  [/drive\.google\.com\/file\//, "cv"],
  [/linkedin\.com/, "linkedin"],
  [/github\.com\/BgYato\/?$/i, "github"],
  [/^mailto:/, "email"],
  [/wa\.me\//, "whatsapp"],
  [/youtube\.com/, "youtube"],
];

function isLocal() {
  return ["127.0.0.1", "localhost"].includes(window.location.hostname);
}

function storage(kind) {
  try {
    return window[kind];
  } catch {
    return null; // modo privado estricto: sin almacenamiento, igual se envía
  }
}

function visitorId() {
  const ls = storage("localStorage");
  let id = ls?.getItem(VISITOR_KEY);
  if (!id) {
    id = (crypto.randomUUID?.() || `${Date.now()}-${Math.random()}`).slice(0, 36);
    ls?.setItem(VISITOR_KEY, id);
  }
  return id;
}

function send(kind, extra = {}) {
  const params = new URLSearchParams(window.location.search);
  const body = JSON.stringify({
    kind,
    path: window.location.pathname + window.location.hash,
    referrer: document.referrer || "",
    utm: params.get("utm_source") || params.get("ref") || "",
    lang: navigator.language,
    screen: `${screen.width}x${screen.height}`,
    visitor: visitorId(),
    me: storage("localStorage")?.getItem(ME_KEY) === "1",
    ...extra,
  });
  // text/plain: petición simple (sin preflight) y sobrevive si la página se cierra al hacer clic
  const blob = new Blob([body], { type: "text/plain" });
  if (!navigator.sendBeacon?.(ENDPOINT, blob)) {
    fetch(ENDPOINT, { method: "POST", body, mode: "no-cors", keepalive: true }).catch(() => {});
  }
}

export function startVisitAlerts() {
  if (isLocal() || ENDPOINT.includes("PENDIENTE")) return;
  const params = new URLSearchParams(window.location.search);
  if (params.has("yo")) storage("localStorage")?.setItem(ME_KEY, "1");

  const ss = storage("sessionStorage");
  if (ss?.getItem(SESSION_KEY) !== "1") {
    ss?.setItem(SESSION_KEY, "1");
    send("visit");
  }

  document.addEventListener(
    "click",
    (event) => {
      const link = event.target.closest?.("a[href]");
      if (!link) return;
      const href = link.getAttribute("href");
      const match = LINKS.find(([re]) => re.test(href));
      if (match) send(match[1], { target: href.replace(/^mailto:.*/, "mailto").slice(0, 200) });
    },
    { capture: true },
  );
}
