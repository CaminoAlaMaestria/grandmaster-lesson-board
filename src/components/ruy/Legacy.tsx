import { LEGACY } from "@/lib/ruy-data";

/** Sección «Su legado al ajedrez». */
export function Legacy() {
  return (
    <div>
      <p className="mb-4 text-center text-xl">🏛️ ¡Lo que Ruy López nos dejó para siempre!</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {LEGACY.map((l) => (
          <div key={l.title} className="rounded-3xl border-4 border-gold/60 bg-card p-6 shadow-lg transition hover:scale-[1.02]">
            <div className="text-6xl">{l.emoji}</div>
            <h3 className="mt-2 text-2xl font-bold text-primary">{l.title}</h3>
            <p className="mt-2 text-xl leading-relaxed">{l.text}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-3xl border-4 border-border bg-secondary p-6 text-center text-xl font-semibold text-secondary-foreground">
        ♟️ La próxima vez que veas una partida que empieza con <b>1. e4</b> y el alfil blanco viaja a <b>b5</b>… ¡ya sabes quién la inventó: RUY LÓPEZ! 🎉
      </div>
    </div>
  );
}
