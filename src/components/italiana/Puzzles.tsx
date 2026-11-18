import { useState } from "react";
import { Chess } from "chess.js";
import { ChessBoard } from "@/components/italiana/ChessBoard";

type Pz = { fen: string; sol: string; san: string; title: string; hint: string };

export const EASY: Pz[] = [
  { title: "El Mate del Pastor", fen: "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4", sol: "h5f7", san: "Qxf7#", hint: "La dama y el alfil apuntan al mismo punto débil." },
  { title: "El Mate del Loco", fen: "rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq - 0 2", sol: "d8h4", san: "Qh4#", hint: "Juegan las negras. La dama tiene una diagonal abierta hacia el rey." },
  { title: "El Hígado Frito", fen: "r1bqkb1r/ppp2ppp/2n5/3np1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq - 0 6", sol: "g5f7", san: "Nxf7", hint: "El caballo salta a f7 y ataca a la dama y a la torre." },
  { title: "El Mate de Legal", fen: "rn1q1bnr/ppp1kB1p/3p2p1/4N3/4P3/2N5/PPPP1PPP/R1BbK2R w KQ - 1 7", sol: "c3d5", san: "Nd5#", hint: "El otro caballo salta al centro y da jaque mate." },
  { title: "La dama golosa", fen: "r1b1kbnr/pppp1Npp/8/6q1/2BnP3/8/PPPP1PPP/RNBQK2R b KQkq - 0 5", sol: "g5g2", san: "Qxg2", hint: "Juegan las negras. Come un peón y ataca a la torre." },
];

export const NORMAL: Pz[] = [
  { title: "La trampa de Legal", fen: "rn1qkbnr/ppp2p1p/3p2p1/4p3/2B1P1b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 0 5", sol: "f3e5", san: "Nxe5", hint: "¡Atrévete a dejar la dama! Come el peón del centro con el caballo." },
  { title: "Blackburne: el contraataque", fen: "r1bqkbnr/pppp1ppp/8/4N3/2BnP3/8/PPPP1PPP/RNBQK2R b KQkq - 0 4", sol: "d8g5", san: "Qg5", hint: "Juegan las negras. La dama ataca al caballo y al peón de g2." },
  { title: "Blackburne: el mate final", fen: "r1b1kbnr/pppp1Npp/8/8/3nq3/8/PPPPBP1P/RNBQKR2 b Qkq - 1 7", sol: "d4f3", san: "Nf3#", hint: "Juegan las negras. El caballo da un jaque que no se puede tapar." },
  { title: "El tenedor de peón", fen: "r1bqk1nr/pppp1ppp/8/2b1n3/2B1P3/8/PPPP1PPP/RNBQK2R w KQkq - 0 5", sol: "d2d4", san: "d4", hint: "Un peón puede atacar a dos piezas a la vez." },
  { title: "Jaque a la descubierta", fen: "rnbqkb1r/pppp1ppp/5n2/4N3/8/8/PPPPQPPP/RNB1KB1R w KQkq - 2 5", sol: "e5c6", san: "Nc6+", hint: "Mueve el caballo: la dama da jaque y el caballo ataca a la dama negra." },
];

export function Puzzles() {
  const [lvl, setLvl] = useState<"easy" | "normal">("easy");
  const list = lvl === "easy" ? EASY : NORMAL;
  const [i, setI] = useState(0);
  const [sel, setSel] = useState<string | null>(null);
  const [res, setRes] = useState<null | { ok: boolean; sq: string }>(null);
  const [fen, setFen] = useState(list[0]!.fen);
  const [score, setScore] = useState(0);
  const [tries, setTries] = useState(0);

  const load = (l: "easy" | "normal", n: number) => {
    const L = l === "easy" ? EASY : NORMAL;
    setLvl(l); setI(n); setSel(null); setRes(null); setTries(0);
    if (n < L.length) setFen(L[n]!.fen);
  };

  if (i >= list.length)
    return (
      <section className="mx-auto max-w-xl rounded-2xl border-4 border-foreground bg-card p-8 text-center shadow-[8px_8px_0_var(--foreground)]">
        <div className="text-7xl">🏆</div>
        <h2 className="mt-3 font-display text-4xl text-primary">¡Retos superados!</h2>
        <p className="mt-2 text-xl font-bold">Acertaste {score} de {list.length} a la primera.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Btn onClick={() => { setScore(0); load(lvl, 0); }}>Repetir 🔄</Btn>
          {lvl === "easy" && <Btn onClick={() => { setScore(0); load("normal", 0); }}>Nivel normal ▶</Btn>}
        </div>
      </section>
    );

  const pz = list[i]!;
  const white = pz.fen.split(" ")[1] === "w";

  const click = (sq: string) => {
    if (res?.ok) return;
    const c = new Chess(pz.fen);
    const p = c.get(sq as never);
    if (!sel || (p && p.color === c.turn())) {
      if (p && p.color === c.turn()) { setSel(sq); setRes(null); }
      return;
    }
    const ok = sel + sq === pz.sol;
    if (ok) {
      c.move({ from: sel, to: sq, promotion: "q" });
      setFen(c.fen());
      if (tries === 0) setScore(score + 1);
    }
    setTries(tries + 1);
    setRes({ ok, sq });
    setSel(null);
  };

  return (
    <section className="mx-auto max-w-3xl rounded-2xl border-4 border-foreground bg-card p-5 shadow-[8px_8px_0_var(--foreground)]">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <Btn active={lvl === "easy"} onClick={() => { setScore(0); load("easy", 0); }}>🌱 El más fácil</Btn>
          <Btn active={lvl === "normal"} onClick={() => { setScore(0); load("normal", 0); }}>🔥 Normal</Btn>
        </div>
        <span className="font-bold text-muted-foreground">Reto {i + 1}/{list.length} · ⭐ {score}</span>
      </div>
      <h3 className="font-display text-2xl text-primary">{pz.title}</h3>
      <p className="mb-4 text-lg font-bold">Juegan las {white ? "blancas ⚪" : "negras ⚫"}. Encuentra la mejor jugada: toca tu pieza y luego la casilla.</p>
      <div className="grid items-start gap-6 md:grid-cols-2">
        <div className="flex justify-center">
          <ChessBoard fen={fen} flipped={!white} selected={sel} onSquare={click}
            good={res?.ok ? res.sq : null} bad={res && !res.ok ? res.sq : null} />
        </div>
        <div className="flex flex-col gap-3">
          {res && (
            <div className={`rounded-xl border-4 border-foreground p-4 text-lg font-bold ${res.ok ? "bg-success text-success-foreground" : "bg-accent text-accent-foreground"}`}>
              {res.ok ? `¡Correcto! ${pz.san} 🎉` : `¡Casi! Pista: ${pz.hint}`}
            </div>
          )}
          {res?.ok && <Btn active onClick={() => load(lvl, i + 1)}>Siguiente ▶</Btn>}
        </div>
      </div>
      <p className="mt-4 text-sm text-muted-foreground">Retos de aperturas al estilo de los ejercicios de Lichess.</p>
    </section>
  );
}

function Btn({ active = true, ...p }: React.ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean }) {
  return <button {...p} className={`rounded-full border-4 border-foreground px-4 py-2 font-display text-lg shadow-[3px_3px_0_var(--foreground)] active:translate-y-1 active:shadow-none ${active ? "bg-primary text-primary-foreground" : "bg-background text-foreground"}`} />;
}
