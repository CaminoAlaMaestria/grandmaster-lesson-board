import { AyudaTDAH } from "@/components/AyudaTDAH";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ChessBoard } from "@/components/italiana/ChessBoard";
import { Puzzles } from "@/components/italiana/Puzzles";

export const Route = createFileRoute("/ficha-italiana")({
  head: () => ({
    meta: [
      { title: "La Aventura Italiana – Cómic de ajedrez para niños" },
      { name: "description", content: "Cómic interactivo para niños de 8 a 10 años que enseña la apertura italiana de ajedrez, con ejercicios al final." },
      { property: "og:title", content: "La Aventura Italiana – Cómic de ajedrez" },
      { property: "og:description", content: "Aprende la apertura italiana con un cómic y ejercicios divertidos." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Pagina,
});

const F = {
  start: "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR",
  e4: "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR",
  e5: "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR",
  nf3: "rnbqkbnr/pppp1ppp/8/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R",
  nc6: "r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R",
  bc4: "r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R",
  bc5: "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R",
};

type Panel = { who: string; face: string; text: string; fen: string; hl?: string[]; title: string };
const PANELS: Panel[] = [
  { title: "¡Bienvenidos!", who: "Leo el Caballo", face: "🐴", fen: F.start, text: "¡Hola, campeones! Soy Leo. Hoy viajamos a Italia para aprender una apertura muy famosa: ¡la Apertura Italiana! Tiene más de 400 años." },
  { title: "Jugada 1: ¡al centro!", who: "Pepe el Peón", face: "🙂", fen: F.e4, hl: ["e2", "e4"], text: "¡Yo salgo primero! Avanzo dos casillas hasta e4. Así controlo el CENTRO del tablero, ¡la zona más importante!" },
  { title: "Las negras responden", who: "Nora la Peona", face: "😎", fen: F.e5, hl: ["e7", "e5"], text: "¡Yo también quiero el centro! Me pongo en e5, justo enfrente de Pepe." },
  { title: "Jugada 2: ¡salta el caballo!", who: "Leo el Caballo", face: "🐴", fen: F.nf3, hl: ["g1", "f3"], text: "¡Hop! Salto a f3. Desde aquí ataco al peón de e5. ¡Los caballos siempre hacia el centro!" },
  { title: "Defensa negra", who: "Nico el Caballo Negro", face: "🦄", fen: F.nc6, hl: ["b8", "c6"], text: "¡No tan rápido! Yo salto a c6 y protejo a Nora. ¡Nadie toca a mi amiga!" },
  { title: "Jugada 3: ¡el Alfil Italiano!", who: "Alba la Alfil", face: "🧙‍♀️", fen: F.bc4, hl: ["f1", "c4"], text: "¡Mi turno! Viajo en diagonal hasta c4. ¡Esta jugada es la que da nombre a la Apertura Italiana!" },
  { title: "El punto débil", who: "Alba la Alfil", face: "🧙‍♀️", fen: F.bc4, hl: ["c4", "d5", "e6", "f7"], text: "¿Veis mi diagonal? Apunto a f7. Ese peón solo lo defiende el rey… ¡es el punto más débil de las negras!" },
  { title: "Las negras copian", who: "Bruno el Alfil Negro", face: "🧛", fen: F.bc5, hl: ["f8", "c5"], text: "¡Pues yo hago lo mismo! Me voy a c5 y apunto a f2. ¡Ahora estamos empatados!" },
  { title: "¡Recuerda los 3 consejos!", who: "Leo el Caballo", face: "🐴", fen: F.bc5, text: "1) Peones al centro. 2) Saca caballos y alfiles pronto. 3) ¡Enroca para proteger a tu rey! Ahora… ¡a por los ejercicios!" },
];

type Ex =
  | { kind: "square"; q: string; fen: string; answer: string; hint: string }
  | { kind: "choice"; q: string; fen: string; options: string[]; answer: number; hint: string };

const EXERCISES: Ex[] = [
  { kind: "square", q: "Eres las blancas. Toca la casilla a la que va el peón en la primera jugada de la Italiana.", fen: F.start, answer: "e4", hint: "El peón del rey avanza dos casillas." },
  { kind: "square", q: "¿A qué casilla salta el caballo blanco para atacar al peón de e5?", fen: F.e5, answer: "f3", hint: "Es el caballo de la derecha (g1)." },
  { kind: "square", q: "¡La jugada estrella! ¿Dónde se coloca el alfil blanco en la Apertura Italiana?", fen: F.nc6, answer: "c4", hint: "Sale de f1 y viaja en diagonal." },
  { kind: "square", q: "Toca el punto débil negro al que apunta el alfil de c4.", fen: F.bc4, answer: "f7", hint: "Sigue la diagonal del alfil hasta un peón." },
  { kind: "choice", q: "¿Qué pieza negra defiende al peón de e5 en la segunda jugada?", fen: F.nc6, options: ["La reina", "El caballo de c6", "El rey"], answer: 1, hint: "Mira quién está en c6." },
  { kind: "choice", q: "¿Por qué es bueno enrocar pronto?", fen: F.bc5, options: ["Para proteger al rey", "Para perder una torre", "Porque es bonito"], answer: 0, hint: "Piensa en el rey." },
];

function Index() {
  const [mode, setMode] = useState<"comic" | "quiz" | "puzzles">("comic");
  return (
    <main className="min-h-screen bg-background px-4 py-8 font-body">
      <header className="mx-auto mb-6 max-w-3xl text-center">
        <h1 className="font-display text-5xl tracking-wide text-primary drop-shadow-[3px_3px_0_var(--foreground)] sm:text-6xl">
          La Aventura Italiana
        </h1>
        <p className="mt-2 text-lg font-bold text-foreground">Un cómic de ajedrez para pequeños campeones ♟️</p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <TabBtn active={mode === "comic"} onClick={() => setMode("comic")}>📖 Cómic</TabBtn>
          <TabBtn active={mode === "quiz"} onClick={() => setMode("quiz")}>🧩 Ejercicios</TabBtn>
          <TabBtn active={mode === "puzzles"} onClick={() => setMode("puzzles")}>♞ Retos</TabBtn>
        </div>
      </header>
      {mode === "comic" ? <Comic onFinish={() => setMode("quiz")} /> : mode === "quiz" ? <Quiz /> : <Puzzles />}
    </main>
  );
}

function TabBtn({ active, ...p }: React.ButtonHTMLAttributes<HTMLButtonElement> & { active: boolean }) {
  return (
    <button
      {...p}
      className={`rounded-full border-4 border-foreground px-5 py-2 font-display text-xl tracking-wide shadow-[4px_4px_0_var(--foreground)] transition active:translate-y-1 active:shadow-none ${active ? "bg-primary text-primary-foreground" : "bg-card text-foreground"}`}
    />
  );
}

function Comic({ onFinish }: { onFinish: () => void }) {
  const [i, setI] = useState(0);
  const p = PANELS[i]!;
  const last = i === PANELS.length - 1;
  return (
    <section className="mx-auto max-w-3xl">
      <div className="rounded-2xl border-4 border-foreground bg-card p-5 shadow-[8px_8px_0_var(--foreground)]">
        <div className="mb-4 flex items-center justify-between">
          <span className="rounded-md border-2 border-foreground bg-accent px-3 py-1 font-display text-xl tracking-wide text-accent-foreground">{p.title}</span>
          <span className="font-bold text-muted-foreground">Viñeta {i + 1}/{PANELS.length}</span>
        </div>
        <div className="grid items-center gap-6 md:grid-cols-2">
          <div className="flex justify-center"><ChessBoard fen={p.fen} highlight={p.hl} /></div>
          <div className="flex flex-col items-start gap-3">
            <div className="relative rounded-3xl border-4 border-foreground bg-background p-4 text-lg font-bold leading-snug text-foreground">
              {p.text}
              <span className="absolute -bottom-4 left-10 h-6 w-6 rotate-45 border-b-4 border-r-4 border-foreground bg-background" />
            </div>
            <div className="mt-3 flex items-center gap-3">
              <span className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-foreground bg-secondary text-4xl">{p.face}</span>
              <span className="font-display text-2xl tracking-wide text-foreground">{p.who}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-6 flex justify-between">
        <TabBtn active={false} disabled={i === 0} onClick={() => setI(i - 1)}>◀ Atrás</TabBtn>
        {last ? (
          <TabBtn active onClick={onFinish}>¡A los ejercicios! 🧩</TabBtn>
        ) : (
          <TabBtn active onClick={() => setI(i + 1)}>Siguiente ▶</TabBtn>
        )}
      </div>
    </section>
  );
}

function Quiz() {
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [result, setResult] = useState<null | { ok: boolean; pick: string | number }>(null);
  const [tries, setTries] = useState(0);
  const done = i >= EXERCISES.length;

  if (done)
    return (
      <section className="mx-auto max-w-xl rounded-2xl border-4 border-foreground bg-card p-8 text-center shadow-[8px_8px_0_var(--foreground)]">
        <div className="text-7xl">🏆</div>
        <h2 className="mt-3 font-display text-4xl tracking-wide text-primary">¡Muy bien, campeón!</h2>
        <p className="mt-2 text-xl font-bold text-foreground">Has acertado {score} de {EXERCISES.length} a la primera.</p>
        <p className="mt-1 text-lg">{"⭐".repeat(Math.max(1, Math.round((score / EXERCISES.length) * 5)))}</p>
        <div className="mt-6"><TabBtn active onClick={() => { setI(0); setScore(0); setResult(null); setTries(0); }}>Jugar otra vez 🔄</TabBtn></div>
      </section>
    );

  const ex = EXERCISES[i]!;
  const answer = (pick: string | number) => {
    if (result?.ok) return;
    const ok = ex.kind === "square" ? pick === ex.answer : pick === ex.answer;
    if (ok && tries === 0) setScore(score + 1);
    setTries(tries + 1);
    setResult({ ok, pick });
  };
  const next = () => { setI(i + 1); setResult(null); setTries(0); };

  return (
    <section className="mx-auto max-w-3xl rounded-2xl border-4 border-foreground bg-card p-5 shadow-[8px_8px_0_var(--foreground)]">
      <div className="mb-3 flex justify-between font-bold text-muted-foreground">
        <span>Ejercicio {i + 1}/{EXERCISES.length}</span><span>⭐ {score}</span>
      </div>
      <p className="mb-4 text-xl font-bold text-foreground">{ex.q}</p>
      <div className="grid items-start gap-6 md:grid-cols-2">
        <div className="flex justify-center">
          <ChessBoard
            fen={ex.fen}
            onSquare={ex.kind === "square" ? answer : undefined}
            good={ex.kind === "square" && result?.ok ? ex.answer : null}
            bad={ex.kind === "square" && result && !result.ok ? (result.pick as string) : null}
          />
        </div>
        <div className="flex flex-col gap-3">
          {ex.kind === "choice" &&
            ex.options.map((o, k) => (
              <button key={o} onClick={() => answer(k)}
                className={`rounded-xl border-4 border-foreground px-4 py-3 text-left text-lg font-bold ${result?.pick === k ? (result?.ok ? "bg-success text-success-foreground" : "bg-destructive text-destructive-foreground") : "bg-background text-foreground hover:bg-secondary"}`}>
                {o}
              </button>
            ))}
          {ex.kind === "square" && !result && <p className="text-lg text-muted-foreground">👆 Toca una casilla del tablero.</p>}
          {result && (
            <div className={`rounded-xl border-4 border-foreground p-4 text-lg font-bold ${result.ok ? "bg-success text-success-foreground" : "bg-accent text-accent-foreground"}`}>
              {result.ok ? "¡Correcto! 🎉" : `¡Casi! Pista: ${ex.hint} Inténtalo otra vez.`}
            </div>
          )}
          {result?.ok && <TabBtn active onClick={next}>Siguiente ▶</TabBtn>}
        </div>
      </div>
    </section>
  );
}

function Pagina() {
  return <AyudaTDAH><Index /></AyudaTDAH>;
}
