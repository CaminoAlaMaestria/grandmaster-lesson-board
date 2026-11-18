import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Chess } from "chess.js";
import { ChessBoard, setPiece } from "@/components/ChessBoard";
import { FICHAS, type FichaInteractiva, type Paso } from "@/lib/fichas";

export const Route = createFileRoute("/ficha/$id")({
  loader: ({ params }) => {
    const f = FICHAS[params.id];
    if (!f) throw notFound();
    return { id: params.id, titulo: f.titulo };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.titulo ?? "Ficha"} — Aula de Ajedrez` },
      { name: "description", content: "Ficha interactiva de ajedrez con explicaciones y ejercicios." },
      { property: "og:title", content: `${loaderData?.titulo ?? "Ficha"} — Aula de Ajedrez` },
      { property: "og:description", content: "Ficha interactiva de ajedrez con explicaciones y ejercicios." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: FichaPage,
});

const PIEZAS = ["K", "Q", "R", "B", "N", "P", "k", "q", "r", "b", "n", "p"];

function FichaPage() {
  const { id } = Route.useLoaderData();
  const clave = `aula-ficha-${id}`;
  const [ficha, setFicha] = useState<FichaInteractiva>(FICHAS[id]!);
  const [i, setI] = useState(0);
  const [editando, setEditando] = useState(false);
  const [puntos, setPuntos] = useState(0);

  useEffect(() => {
    const g = localStorage.getItem(clave);
    if (g) try { setFicha(JSON.parse(g)); } catch {}
  }, [clave]);

  const guardar = (f: FichaInteractiva) => { setFicha(f); localStorage.setItem(clave, JSON.stringify(f)); };
  const editarPaso = (c: Partial<Paso>) => guardar({ ...ficha, pasos: ficha.pasos.map((p, j) => (j === i ? { ...p, ...c } : p)) });
  const paso = ficha.pasos[i];
  const total = ficha.pasos.length;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-5">
          <div>
            <Link to="/" className="text-sm text-primary hover:underline">← Volver al panel</Link>
            <h1 className="font-display text-3xl">{ficha.titulo}</h1>
            <p className="text-sm text-muted-foreground">{ficha.fuente}</p>
          </div>
          <div className="flex gap-2">
            {editando && (
              <button onClick={() => { if (confirm("¿Volver al contenido original?")) { localStorage.removeItem(clave); setFicha(FICHAS[id]!); } }}
                className="rounded-md bg-secondary px-3 py-2 text-sm">Restaurar original</button>
            )}
            <button onClick={() => {
              if (editando) return setEditando(false);
              if (window.prompt("Contraseña de edición") === "2222") setEditando(true); else alert("Contraseña incorrecta");
            }} className="rounded-md border border-border px-3 py-2 text-sm">{editando ? "✓ Terminar edición" : "🔒 Editar"}</button>
          </div>
        </div>
        <div className="mx-auto max-w-5xl px-6 pb-4">
          <div className="h-2 overflow-hidden rounded-full bg-muted">
            <div className="h-full bg-primary transition-all" style={{ width: `${((Math.min(i, total - 1) + 1) / total) * 100}%` }} />
          </div>
          <p className="mt-1 text-xs text-muted-foreground">Paso {Math.min(i + 1, total)} de {total} · ⭐ {puntos} aciertos</p>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-8">
        {!paso ? (
          <div className="rounded-lg border border-border bg-card p-10 text-center">
            <div className="text-6xl">🏆</div>
            <h2 className="font-display mt-3 text-3xl">¡Ficha completada!</h2>
            <p className="mt-2">Has conseguido {puntos} aciertos.</p>
            <button onClick={() => { setI(0); setPuntos(0); }} className="mt-6 rounded-md bg-primary px-4 py-2 text-primary-foreground">Repetir</button>
          </div>
        ) : (
          <PasoVista key={i + (editando ? "e" : "")} paso={paso} editando={editando} editar={editarPaso}
            acierto={() => setPuntos((p) => p + 1)} />
        )}
        {paso && (
          <div className="mt-6 flex justify-between">
            <button disabled={i === 0} onClick={() => setI(i - 1)} className="rounded-md bg-secondary px-4 py-2 disabled:opacity-40">← Anterior</button>
            {editando && (
              <div className="flex gap-2 text-sm">
                <button className="rounded bg-secondary px-3 py-2" onClick={() => {
                  const n = [...ficha.pasos]; n.splice(i + 1, 0, { tipo: "texto", titulo: "Nuevo paso", texto: "", fen: paso.fen }); guardar({ ...ficha, pasos: n }); setI(i + 1);
                }}>+ Paso</button>
                <button className="rounded bg-destructive px-3 py-2 text-destructive-foreground" onClick={() => {
                  if (total > 1 && confirm("¿Borrar este paso?")) { guardar({ ...ficha, pasos: ficha.pasos.filter((_, j) => j !== i) }); setI(Math.max(0, i - 1)); }
                }}>Borrar paso</button>
              </div>
            )}
            <button onClick={() => setI(i + 1)} className="rounded-md bg-primary px-4 py-2 text-primary-foreground">{i === total - 1 ? "Terminar" : "Siguiente →"}</button>
          </div>
        )}
      </main>
    </div>
  );
}

function PasoVista({ paso, editando, editar, acierto }: { paso: Paso; editando: boolean; editar: (c: Partial<Paso>) => void; acierto: () => void }) {
  const [fen, setFen] = useState(paso.fen);
  const [elegida, setElegida] = useState<number | null>(null);
  const [sel, setSel] = useState<string | null>(null);
  const [res, setRes] = useState<null | { ok: boolean; sq: string }>(null);
  const [intentos, setIntentos] = useState(0);
  const [pieza, setPieza] = useState<string>("borrar");

  const clicJugada = (sq: string) => {
    if (!paso.fen || res?.ok) return;
    const c = new Chess(paso.fen);
    const p = c.get(sq as never);
    if (!sel || (p && p.color === c.turn())) { if (p && p.color === c.turn()) { setSel(sq); setRes(null); } return; }
    const ok = (paso.sol ?? []).includes(sel + sq);
    if (ok) { try { c.move({ from: sel, to: sq, promotion: "q" }); setFen(c.fen()); } catch {} if (intentos === 0) acierto(); }
    setIntentos(intentos + 1); setRes({ ok, sq }); setSel(null);
  };

  const clicEditar = (sq: string) => {
    if (!paso.fen) return;
    const n = setPiece(paso.fen, sq, pieza === "borrar" ? null : pieza);
    editar({ fen: n }); setFen(n);
  };

  const input = "w-full rounded border border-input bg-background px-2 py-1 text-sm";

  return (
    <div className="grid gap-8 md:grid-cols-[minmax(0,420px)_1fr]">
      <div>
        {paso.fen && (
          <ChessBoard fen={editando ? paso.fen : fen ?? paso.fen} marcas={paso.marcas} flechas={paso.tipo === "jugada" && !res?.ok ? [] : paso.flechas}
            selected={sel} good={res?.ok ? res.sq : null} bad={res && !res.ok ? res.sq : null}
            onSquare={editando ? clicEditar : paso.tipo === "jugada" ? clicJugada : undefined} />
        )}
        {editando && paso.fen && (
          <div className="mt-3 flex flex-wrap gap-1">
            {PIEZAS.map((p) => (
              <button key={p} onClick={() => setPieza(p)} className={`h-10 w-10 rounded border ${pieza === p ? "border-primary bg-accent" : "border-border bg-card"}`}>
                <img src={`/pieces/${p === p.toUpperCase() ? "w" : "b"}${p.toUpperCase()}.svg`} alt={p} />
              </button>
            ))}
            <button onClick={() => setPieza("borrar")} className={`h-10 rounded border px-2 text-xs ${pieza === "borrar" ? "border-primary bg-accent" : "border-border bg-card"}`}>Borrar</button>
            <p className="w-full text-xs text-muted-foreground">Elige una pieza y toca una casilla para colocarla.</p>
          </div>
        )}
      </div>

      <div className="rounded-lg border border-border bg-card p-6">
        {editando ? (
          <div className="flex flex-col gap-2">
            <select className={input} value={paso.tipo} onChange={(e) => editar({ tipo: e.target.value as Paso["tipo"] })}>
              <option value="texto">Explicación</option><option value="quiz">Pregunta</option><option value="jugada">Ejercicio de jugada</option>
            </select>
            <input className={`${input} font-display text-lg`} value={paso.titulo} onChange={(e) => editar({ titulo: e.target.value })} />
            <textarea className={input} rows={5} value={paso.texto} onChange={(e) => editar({ texto: e.target.value })} />
            <label className="text-xs text-muted-foreground">Posición (FEN)</label>
            <input className={input} value={paso.fen ?? ""} onChange={(e) => { editar({ fen: e.target.value || undefined }); setFen(e.target.value); }} />
            <label className="text-xs text-muted-foreground">Flechas (ej. e2e4, g1f3)</label>
            <input className={input} value={(paso.flechas ?? []).join(", ")} onChange={(e) => editar({ flechas: e.target.value.split(/[\s,]+/).filter(Boolean) })} />
            <label className="text-xs text-muted-foreground">Casillas marcadas (ej. e4, d5)</label>
            <input className={input} value={(paso.marcas ?? []).join(", ")} onChange={(e) => editar({ marcas: e.target.value.split(/[\s,]+/).filter(Boolean) })} />
            {paso.tipo === "quiz" && (<>
              <label className="text-xs text-muted-foreground">Respuestas (una por línea)</label>
              <textarea className={input} rows={4} value={(paso.opciones ?? []).join("\n")} onChange={(e) => editar({ opciones: e.target.value.split("\n") })} />
              <label className="text-xs text-muted-foreground">Número de la respuesta correcta</label>
              <input type="number" min={1} className={input} value={(paso.correcta ?? 0) + 1} onChange={(e) => editar({ correcta: Number(e.target.value) - 1 })} />
            </>)}
            {paso.tipo === "jugada" && (<>
              <label className="text-xs text-muted-foreground">Jugadas correctas (casilla origen y destino, ej. a2a4)</label>
              <input className={input} value={(paso.sol ?? []).join(", ")} onChange={(e) => editar({ sol: e.target.value.split(/[\s,]+/).filter(Boolean) })} />
              <label className="text-xs text-muted-foreground">Explicación al acertar</label>
              <input className={input} value={paso.pista ?? ""} onChange={(e) => editar({ pista: e.target.value })} />
            </>)}
          </div>
        ) : (
          <>
            <span className="text-xs uppercase tracking-widest text-primary">
              {paso.tipo === "texto" ? "📖 Explicación" : paso.tipo === "quiz" ? "❓ Pregunta" : "♟ Ejercicio"}
            </span>
            <h2 className="font-display mt-1 text-2xl">{paso.titulo}</h2>
            <p className="mt-3 whitespace-pre-line leading-relaxed">{paso.texto}</p>
            {paso.tipo === "quiz" && (
              <div className="mt-5 flex flex-col gap-2">
                {(paso.opciones ?? []).map((o, k) => {
                  const ok = k === paso.correcta;
                  const estilo = elegida === null ? "bg-secondary hover:bg-accent" : ok ? "bg-success text-success-foreground" : k === elegida ? "bg-destructive text-destructive-foreground" : "bg-secondary opacity-60";
                  return (
                    <button key={k} disabled={elegida !== null} onClick={() => { setElegida(k); if (ok) acierto(); }}
                      className={`rounded-md px-4 py-3 text-left text-sm ${estilo}`}>{o}</button>
                  );
                })}
                {elegida !== null && <p className="font-medium">{elegida === paso.correcta ? "✅ ¡Correcto!" : "❌ Casi. La respuesta buena está en verde."}</p>}
              </div>
            )}
            {paso.tipo === "jugada" && (
              <div className="mt-5">
                {!res && <p className="text-sm text-muted-foreground">Toca la pieza y luego la casilla de destino.</p>}
                {res?.ok && <p className="font-medium">✅ ¡Muy bien! {paso.pista}</p>}
                {res && !res.ok && <p className="font-medium">❌ No es esa. Inténtalo otra vez.</p>}
                {res && !res.ok && intentos >= 2 && <p className="mt-2 text-sm text-muted-foreground">💡 Pista: {paso.pista}</p>}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
