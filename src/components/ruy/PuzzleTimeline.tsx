import { useState } from "react";
import { MeridaBoard } from "./MeridaBoard";
import { TIMELINE as RUY_TIMELINE, type Milestone } from "@/lib/ruy-data";

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-3xl border-4 border-border bg-card p-6 shadow-lg ${className}`}>{children}</div>;
}

/** Cronología con acertijos: cada hito se desbloquea resolviendo el anterior. */
export function PuzzleTimeline({ timeline: TIMELINE = RUY_TIMELINE, finalText }: { timeline?: Milestone[]; finalText?: string } = {}) {
  const [open, setOpen] = useState(0);
  const [solved, setSolved] = useState<number[]>([]);
  const [wrong, setWrong] = useState<number | null>(null);
  const [showExplain, setShowExplain] = useState(false);

  const total = TIMELINE.length;
  const allSolved = solved.length === total;
  const e = TIMELINE[open]!;
  // Orden fijo por hito (sin desajustes al cargar) que reparte la correcta entre A, B y C
  const ORDERS = [[1, 0, 2], [2, 1, 0], [0, 1, 2], [1, 2, 0], [2, 0, 1], [0, 2, 1]];
  const order = ORDERS[(open * 5 + 1) % ORDERS.length]!.filter((i) => i < e.puzzle.options.length);

  function answer(idx: number) {
    if (idx === e.puzzle.answer) {
      setWrong(null);
      setShowExplain(true);
      if (!solved.includes(open)) setSolved([...solved, open]);
    } else {
      setWrong(idx);
    }
  }

  function goNext() {
    setShowExplain(false);
    setWrong(null);
    setOpen(open + 1);
  }

  return (
    <div>
      <p className="mb-4 text-center text-xl">🧩 ¡Resuelve el acertijo de cada momento para desbloquear el siguiente!</p>

      <div className="flex flex-wrap justify-center gap-3">
        {TIMELINE.map((t, i) => {
          const unlocked = i === 0 || solved.includes(i - 1);
          const isSolved = solved.includes(i);
          return (
            <button
              key={i}
              onClick={() => {
                if (!unlocked) return;
                setShowExplain(false);
                setWrong(null);
                setOpen(i);
              }}
              className={`relative flex h-24 w-24 flex-col items-center justify-center rounded-full border-4 text-3xl transition ${unlocked ? "hover:scale-110" : "opacity-50"} ${i === open ? "border-primary bg-secondary scale-110" : "border-border bg-card"}`}
            >
              {t.emoji}
              <span className="text-sm font-bold">{t.year}</span>
              {isSolved && (
                <span className="absolute -right-1 -top-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-gold bg-gold text-base text-white shadow-md">✔</span>
              )}
              {!unlocked && <span className="absolute inset-0 flex items-center justify-center text-4xl">🔒</span>}
            </button>
          );
        })}
      </div>

      <Card className="mt-6">
        <div className="text-center">
          <div className="text-7xl">{e.emoji}</div>
          <h3 className="mt-2 text-3xl font-bold text-primary">{e.year} · {e.title}</h3>
          <p className="mt-3 text-xl leading-relaxed">{e.text}</p>
        </div>

        {!showExplain ? (
          <div className="mt-6 grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
            <MeridaBoard board={e.puzzle.board} highlight={solved.includes(open) ? e.puzzle.highlight : []} compact />
            <div>
              <p className="text-xl font-bold">🤔 {e.puzzle.question}</p>
              <div className="mt-3 space-y-3">
                {order.map((idx, pos) => (
                  <button
                    key={idx}
                    onClick={() => answer(idx)}
                    className={`w-full rounded-2xl border-4 px-4 py-3 text-left text-lg font-semibold shadow transition hover:scale-[1.02] ${
                      wrong === idx ? "border-destructive bg-destructive/10" : "border-border bg-secondary text-secondary-foreground hover:bg-accent"
                    }`}
                  >
                    {String.fromCharCode(65 + pos)}. {e.puzzle.options[idx]}
                  </button>
                ))}
              </div>
              {wrong !== null && (
                <p className="mt-3 rounded-2xl bg-destructive/15 p-3 text-lg font-bold text-destructive">¡Casi! 💪 Esa no era… ¡inténtalo otra vez!</p>
              )}
            </div>
          </div>
        ) : (
          <div className="mt-6 text-center">
            <div className="inline-flex items-center gap-3 rounded-full border-4 border-gold bg-gold/20 px-6 py-3">
              <span className="text-4xl">🎉</span>
              <p className="text-2xl font-bold text-foreground">¡Correcto, gran maestro!</p>
            </div>
            <div className="mt-5 grid gap-6 text-left md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
              <MeridaBoard board={e.puzzle.board} highlight={e.puzzle.highlight} compact />
              <p className="text-xl leading-relaxed">💡 {e.puzzle.explanation}</p>
            </div>
            {open < total - 1 ? (
              <button onClick={goNext} className="mt-6 rounded-2xl bg-primary px-8 py-4 text-2xl font-bold text-primary-foreground shadow-lg transition hover:scale-105">
                Ir al siguiente hito ⏭️
              </button>
            ) : (
              <p className="mt-6 rounded-2xl bg-accent p-4 text-xl font-bold text-accent-foreground">🏅 ¡Era el último hito! ¡Mira abajo tu premio!</p>
            )}
          </div>
        )}
      </Card>

      {allSolved && (
        <Card className="mt-6 border-4 border-gold bg-gradient-to-b from-gold/25 to-card text-center">
          <div className="text-8xl">🏆</div>
          <h3 className="mt-2 text-4xl font-bold text-primary">¡ENHORABUENA, GRAN MAESTRO!</h3>
          <p className="mt-3 text-xl leading-relaxed">
            {finalText ?? "Has recorrido toda la carrera de Ruy López resolviendo cada acertijo como él: con cabeza, valentía y ganas de aprender. 🇪🇸"}
          </p>
          <p className="mt-2 text-xl">¡Ahora conoces la historia del primer campeón del ajedrez de arriba a abajo! 🥇👑</p>
        </Card>
      )}
    </div>
  );
}
