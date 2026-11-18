import { createServerFn } from "@tanstack/react-start";
import { PODCAST } from "./ruy-data";

interface AudioCache {
  url: string;
  fetchedAt: number;
}
let cache: AudioCache | undefined;
const TTL_MS = 20 * 60 * 1000;

/**
 * Resuelve la URL real del MP3 del episodio de iVoox. La web de iVoox
 * redirige el archivo del feed a un enlace firmado con caducidad corta,
 * así que lo resolvemos en el servidor en el momento de reproducir.
 */
export const getPodcastAudio = createServerFn({ method: "GET" }).handler(async () => {
  if (cache && Date.now() - cache.fetchedAt < TTL_MS) return { url: cache.url };

  try {
    const res = await fetch(PODCAST.feedUrl, {
      method: "GET",
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
        Range: "bytes=0-1",
      },
      redirect: "follow",
    });
    // Consume el cuerpo diminuto para liberar la conexión.
    await res.arrayBuffer().catch(() => undefined);
    if (res.ok && res.url && res.url !== PODCAST.feedUrl) {
      cache = { url: res.url, fetchedAt: Date.now() };
      return { url: cache.url };
    }
  } catch {
    // Silencio: usamos la URL del feed como reserva.
  }
  return { url: PODCAST.feedUrl };
});
