import { describe, expect, it } from "vitest";
import { Chess, type Square, type PieceSymbol } from "chess.js";
import { FICHAS, corregirConsejosGuardados, corregirTituloConsejos } from "@/lib/fichas";
import { juzgarJugada } from "@/lib/ejercicio";

const retos = FICHAS["consejos-parte-2"]!.pasos.filter((p) => p.tipo === "jugada");
const objetivos: [number, Square, PieceSymbol][] = [
  [0, "e2", "n"], [1, "d2", "q"], [2, "e7", "r"], [3, "e5", "n"],
  [4, "e1", "r"], [5, "f4", "b"], [6, "e1", "r"], [7, "e7", "p"],
  [8, "f4", "k"], [9, "e8", "q"],
];

describe("nuevos consejos: planes de dos jugadas del alumno", () => {
  it.each(objetivos)("reto %i: se responde al rival antes de llegar a %s", (indice, casilla, pieza) => {
    const paso = retos[indice]!;
    const linea = paso.linea!;
    expect(linea.length).toBe(3);
    const primera = juzgarJugada(paso.fen!, linea, 0, linea[0]!);
    expect(primera.ok).toBe(true);
    expect(primera.terminado).toBe(false);
    expect(primera.fenRespuesta).not.toBeNull();
    const segunda = juzgarJugada(primera.fenRespuesta!, linea, 2, linea[2]!);
    expect(segunda.ok).toBe(true);
    expect(segunda.terminado).toBe(true);
    const final = new Chess(segunda.fen);
    expect(final.get(casilla)).toEqual({ type: pieza, color: "w" });
    if (indice === 1) {
      for (const sq of ["b1", "c1", "d1", "e1"] as Square[]) expect(final.get(sq)).toBeUndefined();
    }
    if (indice === 4) {
      for (const sq of ["f2", "g2", "h2"] as Square[]) expect(final.get(sq)).toEqual({ type: "p", color: "w" });
    }
  });

  it("una jugada ajena al plan no completa el primer reto", () => {
    const paso = retos[0]!;
    expect(juzgarJugada(paso.fen!, paso.linea!, 0, "h5h3").ok).toBe(false);
  });
});

describe("corrección de la ficha guardada sin perder las ediciones", () => {
  it("corrige el antiguo nombre del panel y conserva un nombre personalizado", () => {
    expect(corregirTituloConsejos("Nivel 1 — 100 consejos para mejorar")).toBe(FICHAS["consejos-rey-enigma"]!.titulo);
    expect(corregirTituloConsejos("Mis consejos para el grupo de Adri")).toBe("Mis consejos para el grupo de Adri");
  });

  it("conserva los textos y tableros guardados al corregir los títulos antiguos", () => {
    const guardada = {
      titulo: "Nivel 1 — 100 consejos para mejorar", fuente: "Apuntes de clase",
      pasos: [{ tipo: "texto" as const, titulo: "100 consejos para mejorar", texto: "Texto del profesor", fen: retos[0]!.fen }],
    };
    const corregida = corregirConsejosGuardados(guardada);
    expect(corregida.titulo).toBe(FICHAS["consejos-rey-enigma"]!.titulo);
    expect(corregida.pasos[0]!.texto).toBe(guardada.pasos[0]!.texto);
    expect(corregida.pasos[0]!.fen).toBe(guardada.pasos[0]!.fen);
    expect(guardada.titulo).toBe("Nivel 1 — 100 consejos para mejorar");
  });
});