// Registro del service worker que permite usar el panel sin internet.
//
// Solo se registra en la app publicada: nunca en el servidor de desarrollo,
// nunca dentro de la vista previa de Lovable y nunca dentro de un iframe.
// En esos contextos se desregistra cualquier copia anterior para no dejar
// una caché vieja sirviendo páginas obsoletas.

const SW_URL = "/sw.js";

// Vistas previas: id-preview--<id>, preview--<id>, preview-2--<id>...
const PREVIEW_LABEL = /^(?:id-preview|preview)(?:-[a-z0-9]+)?--.+$/;
const PREVIEW_HOST_SUFFIXES = [".lovable.app", ".gpt-eng.com", ".gptengineer.run"];

// Hosts de trabajo que nunca deben cachear nada.
const DEV_HOST_SUFFIXES = ["-dev.lovable.app", "-dev.gpt-eng.com", "-dev.gptengineer.run"];
const BLOCKED_HOSTS = ["lovableproject.com", "lovableproject-dev.com", "beta.lovable.dev"];
const BLOCKED_SUFFIXES = [".lovableproject.com", ".lovableproject-dev.com", ".beta.lovable.dev"];

// Host de la vista previa delegada de este proyecto (si Lovable la expone).
const DELEGATED_PREVIEW_HOSTS: string[] = [];

/** `true` cuando el service worker NO debe registrarse en este host. */
export function shouldRefuseServiceWorker(hostname: string, search = ""): boolean {
  const host = hostname.toLowerCase();
  const label = host.split(".")[0] ?? "";

  if (PREVIEW_HOST_SUFFIXES.some((s) => host.endsWith(s)) && PREVIEW_LABEL.test(label)) return true;
  if (DEV_HOST_SUFFIXES.some((s) => host.endsWith(s))) return true;
  if (DELEGATED_PREVIEW_HOSTS.includes(host)) return true;
  if (BLOCKED_HOSTS.includes(host) || BLOCKED_SUFFIXES.some((s) => host.endsWith(s))) return true;

  try {
    if (new URLSearchParams(search).get("sw") === "off") return true;
  } catch {
    // Búsqueda rara: se ignora.
  }

  return false;
}

async function unregisterAppServiceWorkers() {
  if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
  try {
    const registrations = await navigator.serviceWorker.getRegistrations();
    await Promise.all(
      registrations
        .filter((reg) => {
          const url = reg.active?.scriptURL ?? reg.installing?.scriptURL ?? reg.waiting?.scriptURL ?? "";
          return url.endsWith(SW_URL);
        })
        .map((reg) => reg.unregister().catch(() => false)),
    );
  } catch {
    // Sin permisos o sin service workers: nada que limpiar.
  }
}

/** Llama esto una sola vez, desde la app en el navegador. */
export function registerAppServiceWorker() {
  if (typeof window === "undefined") return;

  const refused =
    !import.meta.env.PROD ||
    window.self !== window.top ||
    shouldRefuseServiceWorker(window.location.hostname, window.location.search);

  if (refused) {
    void unregisterAppServiceWorkers();
    return;
  }

  if (!("serviceWorker" in navigator)) return;

  window.addEventListener("load", () => {
    navigator.serviceWorker.register(SW_URL, { scope: "/" }).catch(() => {
      // Sin service worker la app sigue funcionando online: no molestamos al alumno.
    });
  });
}
