import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Chess } from "chess.js";
import { ChessBoard, setPiece } from "@/components/ChessBoard";
import { corregirConsejosGuardados, FICHAS, type FichaInteractiva, type Paso } from "@/lib/fichas";
import { juzgarJugada } from "@/lib/ejercicio";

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
  const [pausa, setPausa] = useState(false);
  const avanzar = () => { const n = i + 1; setI(n); if (!editando && n % 4 === 0 && n < ficha.pasos.length) setPausa(true); };

  useEffect(() => {
    const g = localStorage.getItem(clave);
    if (g) try {
      const guardada = JSON.parse(g) as FichaInteractiva;
      setFicha(id === "consejos-rey-enigma" ? corregirConsejosGuardados(guardada) : guardada);
    } catch {}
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
          <div className="mt-2 flex flex-wrap items-center gap-1">
            {ficha.pasos.map((_, k) => (
              <span key={k} className={`h-3 w-3 rounded-full ${k < i ? "bg-success" : k === i ? "bg-primary ring-2 ring-primary/40" : "bg-muted"}`} />
            ))}
            <span className="ml-3 text-base font-semibold">⭐ {puntos}</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-8">
        {pausa ? (
          <div className="rounded-lg border border-border bg-card p-10 text-center">
            <div className="text-6xl">🧘</div>
            <h2 className="font-display mt-3 text-3xl">¡Mini pausa!</h2>
            <p className="mt-3 text-xl">Levántate, estira los brazos y respira 3 veces. ¡Llevas ⭐ {puntos}!</p>
            <button onClick={() => setPausa(false)} className="mt-6 rounded-md bg-primary px-6 py-3 text-lg font-semibold text-primary-foreground">¡Listo, sigo! ➜</button>
          </div>
        ) : !paso ? (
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
        {paso && !pausa && (
          <div className="mt-6 flex justify-between">
            <button disabled={i === 0} onClick={() => setI(i - 1)} className="rounded-md bg-secondary px-6 py-3 text-lg disabled:opacity-40">← Anterior</button>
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
            <button onClick={avanzar} className="rounded-md bg-primary px-6 py-3 text-lg font-semibold text-primary-foreground">{i === total - 1 ? "Terminar" : "Siguiente →"}</button>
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
  const trozos = trocear(paso.texto);
  const [visibles, setVisibles] = useState(1);
  const [fallos, setFallos] = useState<number[]>([]);
  const leer = () => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(`${paso.titulo}. ${trozos.slice(0, visibles).join(" ")}`);
    u.lang = "es-ES"; u.rate = 0.9; window.speechSynthesis.speak(u);
  };

  // Ejercicios de varias jugadas: tú mueves, el rival responde solo y sigues.
  const linea = paso.linea && paso.linea.length > 0 ? paso.linea : null;
  const [indice, setIndice] = useState(0);
  const [esperando, setEsperando] = useState(false);
  const [ultima, setUltima] = useState<string | null>(null);
  const reloj = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (reloj.current) clearTimeout(reloj.current); }, []);
  const totalJugadas = linea ? Math.ceil(linea.length / 2) : 1;

  const clicLinea = (sq: string, l: string[]) => {
    const actual = fen ?? paso.fen;
    if (!actual || res?.ok || esperando) return;
    const c = new Chess(actual);
    const p = c.get(sq as never);
    if (!sel || (p && p.color === c.turn())) { if (p && p.color === c.turn()) { setSel(sq); setRes(null); } return; }
    const j = juzgarJugada(actual, l, indice, sel + sq);
    setSel(null);
    if (!j.ok) { setIntentos(intentos + 1); setRes({ ok: false, sq }); return; }
    setFen(j.fen);
    if (j.terminado) { if (intentos === 0) acierto(); setUltima(null); setRes({ ok: true, sq }); return; }
    setRes(null); setUltima(sq); setEsperando(true);
    reloj.current = setTimeout(() => {
      setFen(j.fenRespuesta ?? j.fen); setUltima(j.casillaRespuesta); setIndice(indice + 2); setEsperando(false);
    }, 900);
  };

  const clicJugada = (sq: string) => {
    if (linea) return clicLinea(sq, linea);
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
            selected={sel} good={res?.ok ? res.sq : ultima} bad={res && !res.ok ? res.sq : null}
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
            {paso.tipo === "quiz" && visibles >= trozos.length && (<>
              <label className="text-xs text-muted-foreground">Respuestas (una por línea)</label>
              <textarea className={input} rows={4} value={(paso.opciones ?? []).join("\n")} onChange={(e) => editar({ opciones: e.target.value.split("\n") })} />
              <label className="text-xs text-muted-foreground">Número de la respuesta correcta</label>
              <input type="number" min={1} className={input} value={(paso.correcta ?? 0) + 1} onChange={(e) => editar({ correcta: Number(e.target.value) - 1 })} />
            </>)}
            {paso.tipo === "jugada" && (<>
              <label className="text-xs text-muted-foreground">Jugadas correctas (casilla origen y destino, ej. a2a4)</label>
              <input className={input} value={(paso.sol ?? []).join(", ")} onChange={(e) => editar({ sol: e.target.value.split(/[\s,]+/).filter(Boolean) })} />
              <label className="text-xs text-muted-foreground">Solución de varias jugadas: tu jugada, respuesta del rival, tu jugada… (ej. e2e8, d8e8, e1e8). Déjalo vacío si es de una sola jugada.</label>
              <input className={input} value={(paso.linea ?? []).join(", ")} onChange={(e) => editar({ linea: e.target.value.split(/[\s,]+/).filter(Boolean) })} />
              <label className="text-xs text-muted-foreground">Explicación al acertar</label>
              <input className={input} value={paso.pista ?? ""} onChange={(e) => editar({ pista: e.target.value })} />
            </>)}
          </div>
        ) : (
          <>
            <span className="text-xs uppercase tracking-widest text-primary">
              {paso.tipo === "texto" ? "📖 Explicación" : paso.tipo === "quiz" ? "❓ Pregunta" : "♟ Ejercicio"}
            </span>
            <div className="mt-1 flex items-start justify-between gap-2">
              <h2 className="font-display text-3xl">{paso.titulo}</h2>
              <button onClick={leer} aria-label="Leer en voz alta" className="shrink-0 rounded-full bg-secondary px-3 py-2 text-xl">🔊</button>
            </div>
            <div className="mt-4 flex flex-col gap-3 text-xl leading-relaxed">
              {trozos.slice(0, visibles).map((t, k) => (
                <p key={k} className={k === visibles - 1 ? "rounded-md bg-accent/40 p-2" : "opacity-70"}>{t}</p>
              ))}
            </div>
            {visibles < trozos.length && (
              <button onClick={() => setVisibles(visibles + 1)} className="mt-4 rounded-md bg-primary px-5 py-3 text-lg font-semibold text-primary-foreground">Sigue leyendo ➜ ({visibles}/{trozos.length})</button>
            )}
            {paso.tipo === "quiz" && visibles >= trozos.length && (
              <div className="mt-5 flex flex-col gap-2">
                {(paso.opciones ?? []).map((o, k) => {
                  const ok = k === paso.correcta;
                  const resuelto = elegida === paso.correcta;
                  const estilo = resuelto && ok ? "bg-success text-success-foreground" : fallos.includes(k) ? "bg-muted opacity-50 line-through" : "bg-secondary hover:bg-accent";
                  return (
                    <button key={k} disabled={resuelto || fallos.includes(k)} onClick={() => { setElegida(k); if (ok) { if (fallos.length === 0) acierto(); } else setFallos([...fallos, k]); }}
                      className={`rounded-md px-5 py-4 text-left text-lg ${estilo}`}>{o}</button>
                  );
                })}
                {elegida !== null && <p className="text-xl font-semibold">{elegida === paso.correcta ? "🎉 ¡Genial, lo has conseguido!" : "💪 ¡Casi! Prueba otra opción."}</p>}
              </div>
            )}
            {paso.tipo === "jugada" && visibles >= trozos.length && (
              <div className="mt-5 text-lg">
                {linea && !res?.ok && <p className="mb-2 font-semibold" data-testid="jugada-n">Jugada {Math.min(indice / 2 + 1, totalJugadas)} de {totalJugadas}</p>}
                {linea && esperando && <p className="font-semibold">👏 ¡Bien visto! Ahora responde el rival…</p>}
                {linea && !esperando && indice > 0 && !res && <p className="font-semibold">👏 ¡Bien! El rival ha respondido. Te toca otra vez: ¡remata!</p>}
                {!res && !esperando && indice === 0 && <p className="text-sm text-muted-foreground">Toca la pieza y luego la casilla de destino.</p>}
                {res?.ok && <p className="text-xl font-semibold">🎉 ¡Muy bien! {paso.pista}</p>}
                {res && !res.ok && <p className="font-semibold">💪 ¡Casi! Inténtalo otra vez.</p>}
                {res && !res.ok && intentos >= 1 && <p className="mt-2 text-sm text-muted-foreground">💡 Pista: {paso.pista}</p>}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function trocear(texto: string): string[] {
  const frases = texto.split(/\n+/).flatMap((p) => p.match(/[^.!?]+[.!?]*/g) ?? []).map((f) => f.trim()).filter(Boolean);
  const out: string[] = [];
  for (let k = 0; k < frases.length; k += 2) out.push(frases.slice(k, k + 2).join(" "));
  return out.length ? out : [texto];
}
