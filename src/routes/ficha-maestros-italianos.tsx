import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AyudaTDAH } from "@/components/AyudaTDAH";
import { MeridaBoard } from "@/components/ruy/MeridaBoard";
import { PuzzleTimeline } from "@/components/ruy/PuzzleTimeline";
import { APERTURA, CELADA, FACTS, LEGACY, TIMELINE, afterMoves, boardFromChess, type Paso } from "@/lib/maestros-italianos-data";

// Fuente local: sin internet se ve igual.
import "@fontsource/fredoka/400.css";
import "@fontsource/fredoka/600.css";
import "@fontsource/fredoka/700.css";

// Canción y carátula viven dentro de la app (public/media) para sonar sin internet.
const CANCION = "/media/cancion-maestros-italianos.m4a";
const CARATULA = "/media/caratula-maestros-italianos.png";

export const Route = createFileRoute("/ficha-maestros-italianos")({
  head: () => ({
    meta: [
      { title: "Maestros italianos: Boi, Leonardo y Greco | Para niños" },
      { name: "description", content: "Paolo Boi, Leonardo da Cutri y Gioacchino Greco: sus vidas con acertijos de sus partidas, la Apertura Italiana, una celada, su canción y su legado." },
      { property: "og:title", content: "Los maestros italianos del ajedrez para niños" },
      { property: "og:description", content: "Siglos XVI y XVII: vidas, tablero interactivo, celada de Greco, canción y curiosidades." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Pagina,
});

function Pagina() {
  return <AyudaTDAH><Index /></AyudaTDAH>;
}

const TABS = [
  { id: "bio", label: "👤 ¿Quiénes eran?" },
  { id: "time", label: "⏳ Sus vidas 🧩" },
  { id: "board", label: "♟️ ¡A jugar!" },
  { id: "song", label: "🎵 Canción" },
  { id: "facts", label: "🤩 Curiosidades" },
  { id: "legado", label: "🏛️ Su legado" },
] as const;

function Index() {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("bio");
  return (
    <div className="min-h-screen bg-background pb-16 font-[Fredoka] text-foreground">
      <header className="bg-primary px-4 py-8 text-center text-primary-foreground">
        <img src={CARATULA} alt="Tres escenas renacentistas con piezas de ajedrez doradas y un rey" width={360} height={360}
          className="mx-auto h-44 w-44 rounded-full border-8 border-gold object-cover shadow-2xl md:h-52 md:w-52" />
        <h1 className="mt-4 text-4xl font-bold md:text-5xl">Los maestros italianos</h1>
        <p className="mt-2 text-xl">Paolo Boi, Leonardo da Cutri y Gioacchino Greco · siglos XVI y XVII 🇮🇹</p>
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
        {tab === "time" && <PuzzleTimeline timeline={TIMELINE} finalText="Has recorrido las vidas de Boi, Leonardo y Greco resolviendo sus acertijos. ¡Ya juegas con el valor de la escuela italiana! 🇮🇹" />}
        {tab === "board" && (
          <div className="space-y-10">
            <Visor pasos={APERTURA} titulo="¡La Apertura Italiana!" intro="Pulsa Siguiente para ver, jugada a jugada, cómo empezaban sus partidas los maestros italianos." final="🎉 ¡Bravo! Ya sabes jugar la Apertura Italiana como Greco." />
            <Visor pasos={CELADA} titulo="🪤 Celada sencilla de Greco" intro="Una trampa en la casilla f7. ¿Sabrás verla antes de que llegue?" final="🍴 ¡Celada completada! Recuerda: antes de mover, mira siempre la amenaza del rival." />
          </div>
        )}
        {tab === "song" && <Cancion />}
        {tab === "facts" && <Facts />}
        {tab === "legado" && <Legado />}
      </main>
    </div>
  );
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-3xl border-4 border-border bg-card p-6 shadow-lg ${className}`}>{children}</div>;
}

const MAESTROS = [
  { emoji: "🏝️", nombre: "Paolo Boi", apodo: "«El Siracusano»", datos: ["📍 Siracusa (Sicilia)", "📅 1528 – 1598", "🙈 Superpoder: jugar a ciegas", "🏆 Venció a Ruy López en Madrid (1575)"] },
  { emoji: "🤏", nombre: "Leonardo da Cutri", apodo: "«Il Puttino», el Pequeñín", datos: ["📍 Cutri (Calabria)", "📅 ≈1542 – 1587", "💪 Superpoder: aprender de sus derrotas", "🏆 Venció a Ruy López en Madrid (1575)"] },
  { emoji: "📜", nombre: "Gioacchino Greco", apodo: "«El Calabrés»", datos: ["📍 Calabria", "📅 ≈1600 – ≈1634", "⚡ Superpoder: ataques y trampas", "🏆 Primer jugador profesional famoso"] },
];

function Bio() {
  return (
    <div className="space-y-6">
      <Card className="space-y-4 text-xl leading-relaxed">
        <h2 className="text-3xl font-bold text-primary">¡Hola, peques! 👋</h2>
        <p>Hace más de <b>400 años</b>, en Italia, vivieron tres jugadores de ajedrez increíbles.</p>
        <p>Viajaban por cortes de reyes y ciudades lejanas retando a los mejores. ¡Incluso ganaron a <b>Ruy López</b>, el campeón español!</p>
        <p>Les encantaba <b>atacar al rey</b> con valentía. Por eso hablamos de la <b>escuela italiana</b> del ajedrez. 🇮🇹</p>
      </Card>
      <div className="grid gap-4 md:grid-cols-3">
        {MAESTROS.map((m) => (
          <Card key={m.nombre} className="text-center">
            <div className="text-6xl">{m.emoji}</div>
            <h3 className="mt-2 text-2xl font-bold text-primary">{m.nombre}</h3>
            <p className="text-lg font-semibold text-muted-foreground">{m.apodo}</p>
            <ul className="mt-3 space-y-1 text-left text-lg">{m.datos.map((d) => <li key={d}>{d}</li>)}</ul>
          </Card>
        ))}
      </div>
    </div>
  );
}

function evalLabel(v: number): string {
  if (v >= 1) return "⚪ ¡Las blancas van ganando!";
  if (v > 0.05) return "⚪ Las blancas van un poquito mejor";
  return "⚖️ ¡Está equilibrado!";
}

function Visor({ pasos, titulo, intro, final }: { pasos: Paso[]; titulo: string; intro: string; final: string }) {
  const [step, setStep] = useState(0);
  const c = afterMoves(pasos.slice(0, step).map((p) => p.san));
  const hist = c.history({ verbose: true });
  const ult = hist[hist.length - 1];
  const last = step > 0 ? pasos[step - 1]! : null;
  const value = last ? last.eval : 0;
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div>
        <MeridaBoard board={boardFromChess(c)} highlight={ult ? [ult.from, ult.to] : []} />
        <div className="mt-4 flex gap-3">
          <button onClick={() => setStep(0)} className="rounded-2xl bg-muted px-4 py-4 text-2xl font-bold">⏮️</button>
          <button disabled={step === 0} onClick={() => setStep(step - 1)} className="flex-1 rounded-2xl bg-secondary py-4 text-2xl font-bold text-secondary-foreground disabled:opacity-40">⬅️ Atrás</button>
          <button disabled={step === pasos.length} onClick={() => setStep(step + 1)} className="flex-1 rounded-2xl bg-primary py-4 text-2xl font-bold text-primary-foreground disabled:opacity-40">Siguiente ➡️</button>
        </div>
      </div>
      <div className="space-y-6">
        <Card>
          <p className="text-lg font-semibold text-muted-foreground">Paso {step} de {pasos.length}</p>
          <div className="my-2 h-4 overflow-hidden rounded-full bg-muted">
            <div className="h-full bg-primary transition-all" style={{ width: `${(step / pasos.length) * 100}%` }} />
          </div>
          {last ? (
            <>
              <div className="text-7xl">{last.emoji}</div>
              <h3 className="text-3xl font-bold text-primary">{last.nombre}</h3>
              <p className="text-xl font-semibold">{last.who}</p>
              <p className="mt-3 text-xl leading-relaxed">{last.text}</p>
            </>
          ) : (
            <>
              <div className="text-7xl">🎬</div>
              <h3 className="text-3xl font-bold text-primary">{titulo}</h3>
              <p className="mt-3 text-xl leading-relaxed">{intro}</p>
            </>
          )}
          {step === pasos.length && <p className="mt-4 rounded-2xl bg-accent p-4 text-xl font-bold text-accent-foreground">{final}</p>}
        </Card>
        <Card className="border-gold/60">
          <h3 className="text-2xl font-bold text-primary">🔍 ¿Quién va mejor?</h3>
          <p className="mt-1 text-lg font-semibold">{evalLabel(value)}</p>
          <div className="mt-3 flex h-10 overflow-hidden rounded-full border-4 border-wood-frame">
            <div className="bg-board-wood-light transition-all" style={{ width: `${Math.round(((value + 3) / 6) * 100)}%` }} />
            <div className="flex-1 bg-board-wood-dark" />
          </div>
          {last?.tip && <p className="mt-3 rounded-2xl bg-accent p-3 text-lg font-semibold text-accent-foreground">💡 {last.tip}</p>}
        </Card>
      </div>
    </div>
  );
}

function Cancion() {
  // Se carga el audio entero (desde la copia guardada si no hay internet) para que suene sin conexión.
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
      <img src={CARATULA} alt="Carátula de la canción de los maestros italianos" width={360} height={360} className="mx-auto w-full max-w-sm rounded-3xl border-4 border-gold shadow-xl" />
      <h2 className="mt-4 text-3xl font-bold text-primary">🎵 La canción de los maestros italianos</h2>
      <p className="mt-2 text-lg text-muted-foreground">Boi, Leonardo y Greco cantados en 3 minutos. ¡Funciona sin internet!</p>
      <audio controls preload="auto" src={src} className="mt-5 w-full">Tu navegador no puede reproducir audio.</audio>
    </Card>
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
              <div className="text-5xl">{on ? f.emoji : "❓"}</div>
              <p className="mt-3 font-semibold">{on ? f.text : "¡Toca para descubrir!"}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Legado() {
  return (
    <div>
      <p className="mb-4 text-center text-xl">🏛️ ¡Lo que la escuela italiana nos dejó para siempre!</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {LEGACY.map((l) => (
          <div key={l.title} className="rounded-3xl border-4 border-gold/60 bg-card p-6 shadow-lg">
            <div className="text-6xl">{l.emoji}</div>
            <h3 className="mt-2 text-2xl font-bold text-primary">{l.title}</h3>
            <p className="mt-2 text-xl leading-relaxed">{l.text}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-3xl border-4 border-border bg-secondary p-6 text-center text-xl font-semibold text-secondary-foreground">
        ♟️ Cuando veas un alfil blanco en <b>c4</b> apuntando a <b>f7</b>… ¡acuérdate de Boi, Leonardo y Greco! 🇮🇹
      </div>
    </div>
  );
}
