import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";

/** Barra de ayuda para niños con déficit de atención: leer en voz alta, letra grande y pausas. */
export function AyudaTDAH({ children }: { children: ReactNode }) {
  const zona = useRef<HTMLDivElement>(null);
  const [grande, setGrande] = useState(true);
  const [leyendo, setLeyendo] = useState(false);
  const [pausa, setPausa] = useState(false);

  useEffect(() => {
    const t = window.setInterval(() => setPausa(true), 5 * 60 * 1000);
    return () => { window.clearInterval(t); window.speechSynthesis?.cancel(); };
  }, []);

  const leer = () => {
    const s = window.speechSynthesis;
    if (!s) return;
    if (leyendo) { s.cancel(); setLeyendo(false); return; }
    const texto = zona.current?.querySelector("main")?.innerText ?? zona.current?.innerText ?? "";
    const u = new SpeechSynthesisUtterance(texto.slice(0, 1500));
    u.lang = "es-ES"; u.rate = 0.9;
    u.onend = () => setLeyendo(false);
    s.cancel(); s.speak(u); setLeyendo(true);
  };

  return (
    <div>
      <div className="sticky top-0 z-40 flex flex-wrap items-center justify-between gap-2 border-b border-border bg-card px-4 py-2">
        <Link to="/" className="rounded-full bg-secondary px-4 py-2 text-lg font-semibold">← Panel</Link>
        <div className="flex flex-wrap gap-2">
          <button onClick={leer} className="rounded-full bg-primary px-4 py-2 text-lg font-semibold text-primary-foreground">
            {leyendo ? "⏹ Parar" : "🔊 Escuchar"}
          </button>
          <button onClick={() => setGrande(!grande)} className="rounded-full border border-border px-4 py-2 text-lg">
            {grande ? "A− Letra normal" : "A+ Letra grande"}
          </button>
          <button onClick={() => setPausa(true)} className="rounded-full border border-border px-4 py-2 text-lg">🧘 Pausa</button>
        </div>
      </div>
      <div ref={zona} className={grande ? "tdah-grande" : ""}>{children}</div>
      {pausa && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 p-6">
          <div className="max-w-sm rounded-2xl border border-border bg-card p-8 text-center">
            <div className="text-6xl">🧘</div>
            <h2 className="mt-3 text-3xl font-bold">¡Mini pausa!</h2>
            <p className="mt-2 text-xl">Estira los brazos, respira hondo 3 veces y mira por la ventana.</p>
            <button onClick={() => setPausa(false)} className="mt-6 rounded-full bg-primary px-6 py-3 text-xl font-semibold text-primary-foreground">¡Listo! Seguimos ➜</button>
          </div>
        </div>
      )}
    </div>
  );
}
