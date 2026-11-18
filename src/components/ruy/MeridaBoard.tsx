import { type Board } from "@/lib/ruy-data";
const wK = { url: "/pieces/wK.svg" };
const wQ = { url: "/pieces/wQ.svg" };
const wR = { url: "/pieces/wR.svg" };
const wB = { url: "/pieces/wB.svg" };
const wN = { url: "/pieces/wN.svg" };
const wP = { url: "/pieces/wP.svg" };
const bK = { url: "/pieces/bK.svg" };
const bQ = { url: "/pieces/bQ.svg" };
const bR = { url: "/pieces/bR.svg" };
const bB = { url: "/pieces/bB.svg" };
const bN = { url: "/pieces/bN.svg" };
const bP = { url: "/pieces/bP.svg" };

const PIECES: Record<string, { url: string }> = {
  K: wK, Q: wQ, R: wR, B: wB, N: wN, P: wP,
  k: bK, q: bQ, r: bR, b: bB, n: bN, p: bP,
};
const NAMES: Record<string, string> = { k: "rey", q: "dama", r: "torre", b: "alfil", n: "caballo", p: "peón" };

interface Props {
  board: Board;
  highlight?: string[];
  compact?: boolean;
}

/** Madera clásica y piezas Cburnett, como la referencia PGN Creator. */
export function MeridaBoard({ board, highlight = [], compact = false }: Props) {
  return (
    <div role="img" aria-label="Tablero de ajedrez de madera clásica" className={`classic-chess-board overflow-hidden rounded-md border-4 border-wood-frame bg-wood-frame ${compact ? "classic-chess-board--compact" : ""}`}>
      <div className="grid aspect-square grid-cols-8">
        {board.flatMap((row, r) =>
          row.map((p, c) => {
            const name = String.fromCharCode(97 + c) + (8 - r);
            const dark = (r + c) % 2 === 1;
            const isWhite = !!p && p === p.toUpperCase();
            return (
              <div
                key={name}
                className={`relative flex aspect-square min-w-0 items-center justify-center leading-none ${highlight.includes(name) ? "bg-accent" : dark ? "bg-board-wood-dark" : "bg-board-wood-light"}`}
              >
                {c === 0 && <span aria-hidden="true" className="classic-chess-coordinate absolute left-0.5 top-0.5 z-10 text-wood-frame">{8 - r}</span>}
                {r === 7 && <span aria-hidden="true" className="classic-chess-coordinate absolute bottom-0.5 right-0.5 z-10 text-wood-frame">{name[0]}</span>}
                {p && PIECES[p] && (
                  <img
                    src={PIECES[p]?.url}
                    alt={`${NAMES[p.toLowerCase()] ?? "pieza"} ${isWhite ? "blanco" : "negro"} en ${name}`}
                    width={45}
                    height={45}
                    draggable={false}
                    className="pointer-events-none h-full w-full select-none object-contain"
                  />
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
