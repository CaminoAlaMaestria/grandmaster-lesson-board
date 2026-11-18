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

export function setPiece(fen: string, sq: string, piece: string | null): string {
  const b = parseFen(fen);
  const f = FILES.indexOf(sq[0]!);
  const r = 8 - Number(sq[1]);
  b[r]![f] = piece;
  const placement = b
    .map((row) => {
      let s = "", n = 0;
      for (const p of row) {
        if (!p) n++;
        else { if (n) s += n; n = 0; s += p; }
      }
      return s + (n ? n : "");
    })
    .join("/");
  const rest = fen.split(" ").slice(1);
  return [placement, ...(rest.length ? rest : ["w", "-", "-", "0", "1"])].join(" ");
}

const pieceSrc = (p: string) => `/pieces/${p === p.toUpperCase() ? "w" : "b"}${p.toUpperCase()}.svg`;

type Props = {
  fen: string;
  marcas?: string[] | undefined;
  flechas?: string[] | undefined;
  good?: string | null | undefined;
  bad?: string | null | undefined;
  selected?: string | null | undefined;
  flipped?: boolean | undefined;
  onSquare?: ((sq: string) => void) | undefined;
};

const center = (sq: string, flipped?: boolean) => {
  const f = FILES.indexOf(sq[0]!), r = Number(sq[1]);
  const x = flipped ? 7 - f : f, y = flipped ? r - 1 : 8 - r;
  return [x + 0.5, y + 0.5] as const;
};

export function ChessBoard({ fen, marcas = [], flechas = [], good, bad, selected, flipped, onSquare }: Props) {
  const board = parseFen(fen);
  const rows = flipped ? [...board].reverse().map((r) => [...r].reverse()) : board;
  return (
    <div className="w-full max-w-[420px] rounded-lg bg-wood p-2 shadow-xl">
      <div className="relative grid aspect-square w-full grid-cols-8 overflow-hidden rounded-sm">
        {rows.map((row, r) =>
          row.map((p, c) => {
            const fi = flipped ? 7 - c : c;
            const rank = flipped ? r + 1 : 8 - r;
            const sq = FILES.charAt(fi) + rank;
            const light = (r + c) % 2 === 0;
            let ov = "";
            if (marcas.includes(sq)) ov = "bg-board-highlight/60";
            if (selected === sq) ov = "bg-board-highlight/90";
            if (good === sq) ov = "bg-success/70";
            if (bad === sq) ov = "bg-destructive/70";
            return (
              <button key={sq} type="button" onClick={() => onSquare?.(sq)} disabled={!onSquare}
                className={`relative aspect-square ${light ? "bg-sq-light" : "bg-sq-dark"} ${onSquare ? "cursor-pointer" : "cursor-default"}`}
                aria-label={sq}>
                {ov && <span className={`absolute inset-0 ${ov}`} />}
                {p && <img src={pieceSrc(p)} alt="" draggable={false} className="relative h-full w-full" />}
                {c === 0 && <span className="absolute left-0.5 top-0 text-[9px] font-bold text-wood">{rank}</span>}
                {r === 7 && <span className="absolute bottom-0 right-0.5 text-[9px] font-bold text-wood">{FILES[fi]}</span>}
              </button>
            );
          }),
        )}
        {flechas.length > 0 && (
          <svg viewBox="0 0 8 8" className="pointer-events-none absolute inset-0 h-full w-full">
            <defs>
              <marker id="punta" markerWidth="3" markerHeight="3" refX="1.5" refY="1.5" orient="auto">
                <path d="M0,0 L3,1.5 L0,3 z" className="fill-success" />
              </marker>
            </defs>
            {flechas.map((a) => {
              const [x1, y1] = center(a.slice(0, 2), flipped);
              const [x2, y2] = center(a.slice(2, 4), flipped);
              const d = Math.hypot(x2 - x1, y2 - y1), k = (d - 0.35) / d;
              return <line key={a} x1={x1} y1={y1} x2={x1 + (x2 - x1) * k} y2={y1 + (y2 - y1) * k}
                strokeWidth="0.16" strokeLinecap="round" markerEnd="url(#punta)" className="stroke-success opacity-80" />;
            })}
          </svg>
        )}
      </div>
    </div>
  );
}
