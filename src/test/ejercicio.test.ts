import { describe, expect, it } from "vitest";
import { Chess } from "chess.js";
import { juzgarJugada } from "@/lib/ejercicio";
import { FICHAS } from "@/lib/fichas";

const PASILLO = "3r2k1/5ppp/1q6/8/8/8/4QPPP/4R1K1 w - - 0 1";
const LINEA = ["e2e8", "d8e8", "e1e8"];

describe("ejercicios de varias jugadas", () => {
  it("la primera jugada correcta no termina: el rival responde y queda otra jugada", () => {
    const j = juzgarJugada(PASILLO, LINEA, 0, "e2e8");
    expect(j.ok).toBe(true);
    expect(j.terminado).toBe(false);
    expect(j.casillaRespuesta).toBe("e8");
    const fin = juzgarJugada(j.fenRespuesta!, LINEA, 2, "e1e8");
    expect(fin.ok && fin.terminado).toBe(true);
    expect(new Chess(fin.fen).isCheckmate()).toBe(true);
  });

  it("una jugada distinta de la solución no vale", () => {
    expect(juzgarJugada(PASILLO, LINEA, 0, "e2e7").ok).toBe(false);
  });

  it("en la última jugada vale cualquier jaque mate", () => {
    const fen = "5r1k/5p1p/5PpQ/8/8/8/6PP/6K1 w - - 2 2";
    const linea = ["d2h6", "g8h8", "h6g7"];
    expect(juzgarJugada(fen, linea, 2, "h6f8").ok).toBe(true);
    expect(juzgarJugada(fen, linea, 2, "h6h7").ok).toBe(false);
  });

  it("todas las líneas de las fichas son legales, tienen más de una jugada y acaban con jugada del alumno", () => {
    let n = 0;
    for (const [id, f] of Object.entries(FICHAS)) {
      for (const p of f.pasos) {
        if (!p.linea?.length) continue;
        n++;
        expect(p.linea.length % 2, `${id}: ${p.titulo}`).toBe(1);
        expect(p.linea.length, `${id}: ${p.titulo}`).toBeGreaterThanOrEqual(3);
        let fen = p.fen!;
        for (let i = 0; i < p.linea.length; i += 2) {
          const j = juzgarJugada(fen, p.linea, i, p.linea[i]!);
          expect(j.ok, `${id}: ${p.titulo} jugada ${i}`).toBe(true);
          expect(j.terminado).toBe(i + 2 >= p.linea.length);
          fen = j.fenRespuesta ?? j.fen;
        }
      }
    }
    expect(n).toBeGreaterThanOrEqual(12);
  });
});
