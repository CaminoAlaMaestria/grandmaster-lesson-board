import { useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { getPodcastAudio } from "@/lib/podcast.functions";
import { PODCAST } from "@/lib/ruy-data";

const fmt = (s: number) => {
  if (!isFinite(s)) return "0:00";
  const m = Math.floor(s / 60);
  const r = Math.floor(s % 60);
  return `${m}:${String(r).padStart(2, "0")}`;
};

const SPEEDS = [1, 1.25, 1.5, 1.75, 2];
/** Fragmento que se escucha: de 3:30 a 24:00 del episodio. */
export const CLIP_START = 210;
export const CLIP_END = 1440;
const CLIP_LEN = CLIP_END - CLIP_START;

export function PodcastPlayer() {
  const resolveAudio = useServerFn(getPodcastAudio);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0); // tiempo dentro del fragmento
  const [speedIdx, setSpeedIdx] = useState(0);

  const clamp = (t: number) => Math.min(Math.max(CLIP_START, t), CLIP_END);

  async function play() {
    setLoading(true);
    try {
      let url = src;
      if (!url) {
        const { url: resolved } = await resolveAudio();
        url = resolved;
        setSrc(url);
      }
      const a = audioRef.current;
      if (a) {
        if (a.src !== url) a.src = url;
        a.playbackRate = SPEEDS[speedIdx]!;
        if (a.currentTime < CLIP_START || a.currentTime >= CLIP_END) a.currentTime = CLIP_START;
        await a.play();
        setPlaying(true);
      }
    } catch {
      setPlaying(false);
    } finally {
      setLoading(false);
    }
  }

  function pause() {
    audioRef.current?.pause();
    setPlaying(false);
  }

  function skip(sec: number) {
    const a = audioRef.current;
    if (!a) return;
    a.currentTime = clamp(a.currentTime + sec);
  }

  function cycleSpeed() {
    const next = (speedIdx + 1) % SPEEDS.length;
    setSpeedIdx(next);
    if (audioRef.current) audioRef.current.playbackRate = SPEEDS[next]!;
  }

  const pct = (time / CLIP_LEN) * 100;

  return (
    <div>
      <audio
        ref={audioRef}
        preload="metadata"
        onLoadedMetadata={(e) => {
          if (e.currentTarget.currentTime < CLIP_START) e.currentTarget.currentTime = CLIP_START;
        }}
        onTimeUpdate={(e) => {
          const a = e.currentTarget;
          if (a.currentTime >= CLIP_END) {
            a.pause();
            a.currentTime = CLIP_START;
            setPlaying(false);
            setTime(CLIP_LEN);
            return;
          }
          setTime(Math.max(0, a.currentTime - CLIP_START));
        }}
        onEnded={() => setPlaying(false)}
        onError={() => {
          if (src && src !== PODCAST.feedUrl) {
            setSrc(PODCAST.feedUrl);
            if (audioRef.current) audioRef.current.src = PODCAST.feedUrl;
          }
        }}
      />

      <div className="rounded-3xl border-4 border-border bg-card p-6 shadow-lg">
        <div className="flex items-center gap-4">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-primary text-4xl text-primary-foreground shadow-md">🎧</div>
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-muted-foreground">El Rincón del Ajedrez · iVoox</p>
            <h3 className="text-xl font-bold leading-snug text-primary md:text-2xl">{PODCAST.title}</h3>
            <p className="mt-1 text-lg">¡La historia de Ruy López contada para oírla! 📻</p>
          </div>
        </div>

        <div className="mt-5">
          <div
            role="slider"
            aria-label="Progreso del podcast"
            aria-valuemin={0}
            aria-valuemax={CLIP_LEN}
            aria-valuenow={Math.round(time)}
            tabIndex={0}
            onClick={(e) => {
              const a = audioRef.current;
              if (!a) return;
              const rect = e.currentTarget.getBoundingClientRect();
              const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
              a.currentTime = CLIP_START + ratio * CLIP_LEN;
            }}
            className="group relative h-6 w-full cursor-pointer overflow-hidden rounded-full bg-muted"
          >
            <div className="h-full bg-primary transition-all" style={{ width: `${pct}%` }} />
          </div>
          <div className="mt-1 flex justify-between text-lg font-bold text-muted-foreground">
            <span>⏱️ {fmt(time)}</span>
            <span>{fmt(CLIP_LEN)}</span>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <button onClick={() => skip(-300)} className="rounded-2xl bg-secondary px-4 py-3 text-lg font-bold text-secondary-foreground shadow transition hover:scale-105">⏪ 5 min</button>
          <button onClick={() => skip(-15)} className="rounded-2xl bg-secondary px-4 py-3 text-lg font-bold text-secondary-foreground shadow transition hover:scale-105">⏪ 15 seg</button>
          {playing ? (
            <button onClick={pause} className="rounded-2xl bg-primary px-8 py-4 text-2xl font-bold text-primary-foreground shadow-lg transition hover:scale-105">⏸️ Pausa</button>
          ) : (
            <button onClick={play} disabled={loading} className="rounded-2xl bg-primary px-8 py-4 text-2xl font-bold text-primary-foreground shadow-lg transition hover:scale-105 disabled:opacity-60">
              {loading ? "⏳ Cargando…" : "▶️ ¡Escuchar!"}
            </button>
          )}
          <button onClick={() => skip(30)} className="rounded-2xl bg-secondary px-4 py-3 text-lg font-bold text-secondary-foreground shadow transition hover:scale-105">30 seg ⏩</button>
          <button onClick={() => skip(60)} className="rounded-2xl bg-secondary px-4 py-3 text-lg font-bold text-secondary-foreground shadow transition hover:scale-105">1 min ⏩</button>
          <button onClick={() => skip(300)} className="rounded-2xl bg-secondary px-4 py-3 text-lg font-bold text-secondary-foreground shadow transition hover:scale-105">5 min ⏩</button>
        </div>

        <div className="mt-4 text-center">
          <button onClick={cycleSpeed} className="rounded-full border-4 border-border bg-accent px-6 py-2 text-xl font-bold text-accent-foreground shadow transition hover:scale-105">
            🐢 {SPEEDS[speedIdx]!.toLocaleString("es-ES")}× 🐇
          </button>
          <p className="mt-1 text-sm text-muted-foreground">Toca para cambiar la velocidad</p>
        </div>
      </div>

      <p className="mt-4 text-center text-lg">
        Si el audio no suena aquí, también puedes <a href={PODCAST.pageUrl} target="_blank" rel="noreferrer" className="font-bold text-primary underline">escucharlo en iVoox</a>.
      </p>
    </div>
  );
}
