import { AyudaTDAH } from "@/components/AyudaTDAH";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import portrait from "@/assets/ruy-lopez.png";
import { PodcastPlayer } from "@/components/ruy/PodcastPlayer";
import { MeridaBoard } from "@/components/ruy/MeridaBoard";
import { PuzzleTimeline } from "@/components/ruy/PuzzleTimeline";
import { Legacy } from "@/components/ruy/Legacy";
import { FACTS, MOVES, boardAt } from "@/lib/ruy-data";

// Fuente local: sin internet se ve igual.
import "@fontsource/fredoka/400.css";
import "@fontsource/fredoka/600.css";
import "@fontsource/fredoka/700.css";

export const Route = createFileRoute("/ficha-ruy-lopez")({
  head: () => ({
    meta: [
      { title: "Ruy López: ¡el primer campeón de ajedrez! | Para niños" },
      { name: "description", content: "Conoce a Ruy López de Segura: biografía, acertijos de su vida, la Apertura Española con tablero Mérida, su podcast y su legado. ¡Para peques de 7 a 10 años!" },
      { property: "og:title", content: "Ruy López para niños" },
      { property: "og:description", content: "Biografía, línea de tiempo con acertijos, tablero Mérida interactivo, podcast y curiosidades de la Apertura Española." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "icon", type: "image/png", href: "/favicon.png" }],
  }),
  component: Pagina,
});

const TABS = [
  { id: "bio", label: "👤 ¿Quién era?" },
  { id: "time", label: "⏳ Su vida 🧩" },
  { id: "board", label: "♟️ ¡A jugar!" },
  { id: "podcast", label: "🎵 Canción" },
  { id: "ivoox", label: "🎧 Podcast" },
  { id: "facts", label: "🤩 Curiosidades" },
  { id: "legado", label: "🏛️ Su legado" },
] as const;

function Index() {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("bio");
  return (
    <div className="min-h-screen bg-background pb-16 font-[Fredoka] text-foreground">
      <header className="bg-primary px-4 py-8 text-center text-primary-foreground">
        <img
          src={portrait}
          alt="Retrato ilustrado de Ruy López de Segura con su corona dorada"
          width={1024}
          height={1024}
          className="mx-auto h-44 w-44 rounded-full border-8 border-gold object-cover shadow-2xl md:h-52 md:w-52"
        />
        <h1 className="mt-4 text-4xl font-bold md:text-5xl">Ruy López de Segura</h1>
        <p className="mt-2 text-xl">¡El primer campeón de ajedrez de la historia! 🇪🇸</p>
      </header>
      <nav className="mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-3 px-4">
        {TABS.map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`rounded-full border-4 px-6 py-3 text-xl font-semibold transition hover:scale-105 ${tab === t.id ? "border-primary bg-accent text-accent-foreground" : "border-border bg-card"}`}>
            {t.label}
          </button>
        ))}
      </nav>
      <main className="mx-auto mt-8 max-w-4xl px-4">
        {tab === "bio" && <Bio />}
        {tab === "time" && <PuzzleTimeline />}
        {tab === "board" && <Viewer />}
        {tab === "podcast" && <Cancion />}
        {tab === "ivoox" && <PodcastPlayer />}
        {tab === "facts" && <Facts />}
        {tab === "legado" && <Legacy />}
      </main>
    </div>
  );
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-3xl border-4 border-border bg-card p-6 shadow-lg ${className}`}>{children}</div>;
}

function Bio() {
  return (
    <div className="grid gap-6 md:grid-cols-[1fr_2fr]">
      <Card className="text-center">
        <img src={portrait} alt="Retrato de Ruy López" width={1024} height={1024} loading="lazy" className="mx-auto h-40 w-40 rounded-full border-4 border-gold object-cover shadow-lg" />
        <h2 className="mt-2 text-2xl font-bold">Ficha del campeón</h2>
        <ul className="mt-4 space-y-2 text-left text-lg">
          <li>📍 <b>De:</b> Zafra, España</li>
          <li>📅 <b>Época:</b> años 1500</li>
          <li>⛪ <b>Trabajo:</b> sacerdote</li>
          <li>♟️ <b>Superpoder:</b> ¡el ajedrez!</li>
          <li>🏆 <b>Título:</b> mejor jugador hacia 1560</li>
        </ul>
      </Card>
      <Card className="space-y-4 text-xl leading-relaxed">
        <h2 className="text-3xl font-bold text-primary">¡Hola, peques! 👋</h2>
        <p>Hace muchííísimo tiempo, hace casi <b>500 años</b>, vivía en España un señor llamado <b>Ruy López</b>.</p>
        <p>Era cura, pero lo que más le gustaba del mundo era… ¡jugar al <b>ajedrez</b>! ♟️</p>
        <p>Era tan bueno que ganaba a todos, incluso a los campeones de Italia. Por eso muchos le llaman <b>el primer campeón del mundo</b> (aunque entonces no había campeonatos oficiales).</p>
        <p>Y además inventó una forma de empezar la partida que hoy usan los mejores jugadores: <b>¡la Apertura Española!</b> 🎉</p>
      </Card>
    </div>
  );
}

function evalLabel(v: number): string {
  if (v <= -1) return "⚫ ¡Las negras van ganando!";
  if (v < -0.05) return "⚫ Las negras van un poquito mejor";
  if (v < 0.05) return "⚖️ ¡Está equilibrado!";
  if (v < 1) return "⚪ Las blancas van un poquito mejor";
  return "⚪ ¡Las blancas van ganando!";
}

function Viewer() {
  const [step, setStep] = useState(0);
  const b = boardAt(step);
  const last = step > 0 ? MOVES[step - 1] : null;
  const hl = last ? [last.from, last.to] : [];
  const value = last ? last.eval : 0;
  const whitePct = Math.round(((value + 3) / 6) * 100);

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div>
        <MeridaBoard board={b} highlight={hl} />
        <div className="mt-4 flex gap-3">
          <button onClick={() => setStep(0)} className="rounded-2xl bg-muted px-4 py-4 text-2xl font-bold">⏮️</button>
          <button disabled={step === 0} onClick={() => setStep(step - 1)} className="flex-1 rounded-2xl bg-secondary py-4 text-2xl font-bold text-secondary-foreground disabled:opacity-40">⬅️ Atrás</button>
          <button disabled={step === MOVES.length} onClick={() => setStep(step + 1)} className="flex-1 rounded-2xl bg-primary py-4 text-2xl font-bold text-primary-foreground disabled:opacity-40">Siguiente ➡️</button>
        </div>
      </div>
      <div className="space-y-6">
        <Card>
          <p className="text-lg font-semibold text-muted-foreground">Paso {step} de {MOVES.length}</p>
          <div className="my-2 h-4 overflow-hidden rounded-full bg-muted">
            <div className="h-full bg-primary transition-all" style={{ width: `${(step / MOVES.length) * 100}%` }} />
          </div>
          {last ? (
            <>
              <div className="text-7xl">{last.emoji}</div>
              <h3 className="text-3xl font-bold text-primary">{last.name}</h3>
              <p className="text-xl font-semibold">{last.who}</p>
              <p className="mt-3 text-xl leading-relaxed">{last.text}</p>
            </>
          ) : (
            <>
              <div className="text-7xl">🎬</div>
              <h3 className="text-3xl font-bold text-primary">¡La Apertura Española!</h3>
              <p className="mt-3 text-xl leading-relaxed">Las piezas están listas. Pulsa <b>Siguiente</b> para ver, jugada a jugada, cómo empezaba Ruy López sus partidas. 🧠</p>
            </>
          )}
          {step === MOVES.length && <p className="mt-4 rounded-2xl bg-accent p-4 text-xl font-bold text-accent-foreground">🎉 ¡Bravo! ¡Ya sabes jugar la Apertura Española como Ruy López!</p>}
        </Card>

        <Card className="border-gold/60">
          <h3 className="text-2xl font-bold text-primary">🔍 Módulo de análisis</h3>
          <p className="mt-1 text-lg font-semibold">{evalLabel(value)}</p>
          <div className="mt-3 flex h-10 overflow-hidden rounded-full border-4 border-wood-frame">
            <div className="bg-board-wood-light transition-all" style={{ width: `${whitePct}%` }} />
            <div className="flex-1 bg-board-wood-dark" />
          </div>
          <div className="mt-1 flex justify-between text-sm font-bold text-muted-foreground">
            <span>⚪ Blancas</span>
            <span>Negras ⚫</span>
          </div>
          {last && <p className="mt-3 rounded-2xl bg-accent p-3 text-lg font-semibold text-accent-foreground">💡 {last.tip}</p>}
          {!last && <p className="mt-3 text-lg text-muted-foreground">Avanza una jugada y aquí veremos quién lleva la ventaja…</p>}
        </Card>
      </div>
    </div>
  );
}

function Facts() {
  const [flip, setFlip] = useState<number[]>([]);
  return (
    <div>
      <p className="mb-4 text-center text-xl">🃏 ¡Toca las cartas para descubrir secretos!</p>
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {FACTS.map((f, i) => {
          const on = flip.includes(i);
          return (
            <button key={i} onClick={() => setFlip(on ? flip.filter((x) => x !== i) : [...flip, i])}
              className={`min-h-48 rounded-3xl border-4 p-5 text-xl transition hover:scale-105 ${on ? "border-primary bg-card" : "border-border bg-secondary text-secondary-foreground"}`}>
              {on ? <><div className="text-5xl">{f.emoji}</div><p className="mt-2">{f.text}</p></> : <><div className="text-6xl">❓</div><p className="mt-2 font-bold">Curiosidad {i + 1}</p></>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Pagina() {
  return <AyudaTDAH><Index /></AyudaTDAH>;
}

// Canción guardada dentro de la app (public/media) para sonar sin internet.
const CANCION = "/media/cancion-ruy-lopez.m4a";

function Cancion() {
  const [src, setSrc] = useState(CANCION);
  useEffect(() => {
    let url: string | null = null;
    fetch(CANCION).then((r) => (r.ok ? r.blob() : null)).then((b) => {
      if (b) { url = URL.createObjectURL(b); setSrc(url); }
    }).catch(() => {});
    return () => { if (url) URL.revokeObjectURL(url); };
  }, []);
  return (
    <Card className="mx-auto max-w-xl text-center">
      <img src={portrait} alt="Retrato de Ruy López" width={360} height={360} className="mx-auto w-full max-w-sm rounded-3xl border-4 border-gold shadow-xl" />
      <h2 className="mt-4 text-3xl font-bold text-primary">🎵 La canción de Ruy López</h2>
      <p className="mt-2 text-lg text-muted-foreground">¡El rey del tablero en 3 minutos! Funciona sin internet.</p>
      <audio controls preload="auto" src={src} className="mt-5 w-full">Tu navegador no puede reproducir audio.</audio>
    </Card>
  );
}
