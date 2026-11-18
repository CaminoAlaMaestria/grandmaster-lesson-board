const FILES = "abcdefgh";

export function parseFen(fen: string): (string | null)[][] {
  return fen.split(" ")[0]!.split("/").map((row) => {
    const out: (string | null)[] = [];
    for (const c of row) {
      if (/\d/.test(c)) for (let i = 0; i < Number(c); i++) out.push(null);
      else out.push(c);
    }
    return out;
  });
}

const pieceSrc = (p: string) => `/pieces/${p === p.toUpperCase() ? "w" : "b"}${p.toUpperCase()}.svg`;

type Props = {
  fen: string;
  highlight?: string[] | undefined;
  good?: string | null | undefined;
  bad?: string | null | undefined;
  selected?: string | null | undefined;
  flipped?: boolean | undefined;
  onSquare?: ((sq: string) => void) | undefined;
};

export function ChessBoard({ fen, highlight = [], good, bad, selected, flipped, onSquare }: Props) {
  const board = parseFen(fen);
  const rows = flipped ? [...board].reverse().map((r) => [...r].reverse()) : board;
  return (
    <div className="w-full max-w-[380px] rounded-lg bg-wood p-2 shadow-xl">
      <div className="grid aspect-square w-full grid-cols-8 overflow-hidden rounded-sm">
        {rows.map((row, r) =>
          row.map((p, c) => {
            const fi = flipped ? 7 - c : c;
            const rank = flipped ? r + 1 : 8 - r;
            const sq = FILES.charAt(fi) + rank;
            const light = (r + c) % 2 === 0;
            let ov = "";
            if (highlight.includes(sq)) ov = "bg-board-highlight/70";
            if (selected === sq) ov = "bg-board-highlight/80";
            if (good === sq) ov = "bg-success/70";
            if (bad === sq) ov = "bg-destructive/70";
            return (
              <button
                key={sq}
                type="button"
                onClick={() => onSquare?.(sq)}
                disabled={!onSquare}
                className={`relative aspect-square ${light ? "bg-sq-light" : "bg-sq-dark"} ${onSquare ? "cursor-pointer" : "cursor-default"}`}
                aria-label={sq}
              >
                {ov && <span className={`absolute inset-0 ${ov}`} />}
                {p && <img src={pieceSrc(p)} alt="" draggable={false} className="relative h-full w-full" />}
                {c === 0 && <span className="absolute left-0.5 top-0 text-[9px] font-bold text-wood">{rank}</span>}
                {r === 7 && <span className="absolute bottom-0 right-0.5 text-[9px] font-bold text-wood">{FILES[fi]}</span>}
              </button>
            );
          }),
        )}
      </div>
    </div>
  );
}
