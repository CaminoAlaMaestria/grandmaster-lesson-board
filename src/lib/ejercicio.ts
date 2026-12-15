import { Chess } from "chess.js";

export type Juicio = {
  ok: boolean;
  /** Posición tras la jugada del alumno. */
  fen: string;
  /** Posición tras la respuesta automática del rival, si la hay. */
  fenRespuesta: string | null;
  /** Casilla a la que llega la respuesta del rival. */
  casillaRespuesta: string | null;
  terminado: boolean;
};

function mover(c: Chess, uci: string): boolean {
  try {
    c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] ?? "q" });
    return true;
  } catch {
    return false;
  }
}

/**
 * Juzga una jugada del alumno dentro de una línea de varias jugadas.
 * `linea` alterna: jugada del alumno, respuesta del rival, jugada del alumno…
 * `indice` es la posición en `linea` de la jugada que toca al alumno.
 * Si la línea acaba en mate, en la última jugada vale cualquier jaque mate.
 */
export function juzgarJugada(fen: string, linea: string[], indice: number, uci: string): Juicio {
  const mal: Juicio = { ok: false, fen, fenRespuesta: null, casillaRespuesta: null, terminado: false };
  const esperada = linea[indice];
  if (!esperada) return mal;
  const ultima = indice >= linea.length - 1;
  const c = new Chess(fen);
  const exacta = uci.slice(0, 4) === esperada.slice(0, 4);
  if (!mover(c, exacta ? esperada : uci)) return mal;
  if (!exacta) {
    const ref = new Chess(fen);
    const acabaEnMate = ultima && mover(ref, esperada) && ref.isCheckmate();
    if (!(acabaEnMate && c.isCheckmate())) return mal;
  }
  const tras = c.fen();
  const respuesta = linea[indice + 1];
  if (ultima || !respuesta || !mover(c, respuesta)) {
    return { ok: true, fen: tras, fenRespuesta: null, casillaRespuesta: null, terminado: true };
  }
  return { ok: true, fen: tras, fenRespuesta: c.fen(), casillaRespuesta: respuesta.slice(2, 4), terminado: indice + 2 >= linea.length };
}
