import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { corregirTituloConsejos } from "@/lib/fichas";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aula de Ajedrez — Panel de clases" },
      { name: "description", content: "Panel para dar clases de ajedrez: campeones, apertura italiana, clases básicas, aperturas, medio juego y finales." },
      { property: "og:title", content: "Aula de Ajedrez — Panel de clases" },
      { property: "og:description", content: "Fichas de campeones, aperturas, clases básicas y finales para clases de ajedrez." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

type Ficha = {
  titulo: string;
  nivel?: string | undefined;
  descripcion: string;
  enlaces: { etiqueta: string; url: string; ver?: string | undefined }[];
};


const SECCIONES: { id: string; icono: string; nombre: string; fichas: Ficha[] }[] = [
  {
    id: "campeones",
    icono: "♔",
    nombre: "Campeones mundiales",
    fichas: [
      {
        titulo: "Ruy López — ajedrez y vida",
        descripcion: "Primer campeón del mundo no oficial (1560, España): biografía, línea de tiempo y partidas.",
        enlaces: [{ etiqueta: "Abrir ficha", url: "/ficha-ruy-lopez" }],
      },
      {
        titulo: "Maestros italianos — Boi, Leonardo y Greco",
        descripcion: "Siglos XVI y XVII: sus vidas con partidas, la Apertura Italiana, una celada, su canción y su legado.",
        enlaces: [{ etiqueta: "Abrir ficha", url: "/ficha-maestros-italianos" }],
      },
    ],
  },
  {
    id: "italiana",
    icono: "♗",
    nombre: "Apertura italiana",
    fichas: [
      {
        titulo: "Italian Opening Comic Quest",
        nivel: "8–10 años",
        descripcion: "Cómic interactivo para aprender la apertura italiana, con ejercicios al final.",
        enlaces: [{ etiqueta: "Abrir ficha", url: "/ficha-italiana" }],
      },
    ],
  },
  {
    id: "basicas",
    icono: "♙",
    nombre: "Clases básicas",
    fichas: [
      {
        titulo: "Nivel 1 — 10 consejos para mejorar (Parte 1)",
        nivel: "Nivel 1",
        descripcion: "Los primeros 10 consejos de Rey Enigma: posiciones con flechas, preguntas y jugadas para resolver.",
        enlaces: [{ etiqueta: "Abrir ficha", url: "/ficha/consejos-rey-enigma" }],
      },
      {
        titulo: "10 consejos para mejorar (Parte 2)",
        nivel: "Consejos 11–20",
        descripcion: "Otros 10 consejos adaptados de Lichess: actividad de piezas, rey seguro y finales, con retos de 2 jugadas tuyas.",
        enlaces: [{ etiqueta: "Abrir ficha", url: "/ficha/consejos-parte-2" }],
      },
      {
        titulo: "Nivel 2 — Jugadas especiales, mates rápidos y tablas",
        nivel: "Nivel 2",
        descripcion: "Enroque, coronación, mate del loco y del pastor, ahogado y tipos de tablas, con preguntas y jugadas.",
        enlaces: [{ etiqueta: "Abrir ficha", url: "/ficha/reglas-especiales-2" }],
      },
      {
        titulo: "Nivel 3 — Mates frecuentes",
        nivel: "Nivel 3",
        descripcion: "Mate del beso, del tubo, del pasillo, de la escalera, de la coz y árabe: míralos y dalos tú.",
        enlaces: [{ etiqueta: "Abrir ficha", url: "/ficha/mates-frecuentes-3" }],
      },
      {
        titulo: "Nivel 4 — Mates en 2 y 3 jugadas",
        nivel: "Nivel 4",
        descripcion: "Ejercicios más difíciles: tú mueves, el rival responde y tú rematas. Sacrificios de dama, mate de Legal y mate de Réti.",
        enlaces: [{ etiqueta: "Abrir ficha", url: "/ficha/mates-en-dos-4" }],
      },
    ],
  },
  {
    id: "teoria",
    icono: "♞",
    nombre: "Aperturas, medio juego y finales",
    fichas: [
      {
        titulo: "Finales básicos — Nivel 1",
        nivel: "Nivel 1",
        descripcion: "Regla del cuadrado, oposición y Rey y peón contra Rey, con preguntas y ejercicios en el tablero.",
        enlaces: [{ etiqueta: "Abrir ficha", url: "/ficha/finales-basicos-1" }],
      },
      {
        titulo: "Medio juego — Tácticas Nivel 1",
        nivel: "Nivel 1",
        descripcion: "Doble, clavada, rayos X, jaque a la descubierta y jaque doble, con un ejercicio de cada uno.",
        enlaces: [{ etiqueta: "Abrir ficha", url: "/ficha/tacticas-1" }],
      },
      {
        titulo: "Medio juego — Tácticas Nivel 2",
        nivel: "Nivel 2",
        descripcion: "Combinaciones de 2 y 3 jugadas: descubierta, quitar al defensor, pieza clavada, doble de caballo y rayos X.",
        enlaces: [{ etiqueta: "Abrir ficha", url: "/ficha/tacticas-2" }],
      },
    ],
  },
];

function Index() {
  const [secciones, setSecciones] = useState(SECCIONES);
  const [editando, setEditando] = useState(false);
  useEffect(() => {
    const g = localStorage.getItem("aula-secciones-v3");
    if (g) try {
      // Respeta lo editado y añade las fichas nuevas que aún no estaban guardadas.
      const guardadas = JSON.parse(g) as typeof SECCIONES;
      for (const sec of guardadas) {
        for (const ficha of sec.fichas) {
          if (ficha.enlaces.some((e) => e.url === "/ficha/consejos-rey-enigma")) {
            ficha.titulo = corregirTituloConsejos(ficha.titulo);
          }
        }
      }
      for (const base of SECCIONES) {
        const sec = guardadas.find((s) => s.id === base.id);
        if (!sec) continue;
        for (const ficha of base.fichas) {
          const url = ficha.enlaces[0]?.url;
          if (url && !guardadas.some((s) => s.fichas.some((f) => f.enlaces.some((e) => e.url === url)))) sec.fichas.push(ficha);
        }
      }
      setSecciones(guardadas);
    } catch {}
  }, []);
  const guardar = (n: typeof SECCIONES) => { setSecciones(n); localStorage.setItem("aula-secciones-v3", JSON.stringify(n)); };
  const editarFicha = (i: number, cambio: Partial<Ficha>) =>
    guardar(secciones.map((s) => s.id !== activa ? s : { ...s, fichas: s.fichas.map((f, j) => (j === i ? { ...f, ...cambio } : f)) }));
  const toggleEdicion = () => {
    if (editando) return setEditando(false);
    if (window.prompt("Contraseña de edición") === "2222") setEditando(true);
    else window.alert("Contraseña incorrecta");
  };
  const [activa, setActiva] = useState("campeones");
  const [visor, setVisor] = useState<{ titulo: string; url: string; externo: string } | null>(null);
  const seccion = secciones.find((s) => s.id === activa) ?? secciones[0]!;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-6xl px-6 py-8">
          <p className="text-sm uppercase tracking-[0.3em] text-primary">Aula de ajedrez</p>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <img
                src="/favicon.png"
                alt=""
                width={56}
                height={56}
                className="h-12 w-12 rounded-xl border border-border shadow-sm"
              />
              <h1 className="font-display text-4xl md:text-5xl">Panel de clases</h1>
            </div>
            <div className="flex gap-2">
              {editando && (
                <button onClick={() => { if (confirm("¿Volver al contenido original?")) { localStorage.removeItem("aula-secciones-v3"); setSecciones(SECCIONES); } }}
                  className="rounded-md bg-secondary px-3 py-2 text-sm">Restaurar original</button>
              )}
              <button onClick={toggleEdicion} className="rounded-md border border-border px-3 py-2 text-sm">
                {editando ? "✓ Terminar edición" : "🔒 Editar"}
              </button>
            </div>
          </div>
        </div>
        <nav className="mx-auto flex max-w-6xl flex-wrap gap-2 px-6 pb-4">
          {secciones.map((s) => (
            <button
              key={s.id}
              onClick={() => setActiva(s.id)}
              className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                s.id === activa ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-accent"
              }`}
            >
              <span className="mr-2 text-lg">{s.icono}</span>
              {s.nombre}
            </button>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        <h2 className="font-display mb-6 text-3xl">{seccion.nombre}</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {seccion.fichas.map((f, i) => (
            <article key={i} className="flex flex-col rounded-lg border border-border bg-card p-6 shadow-sm">
              <div className="mb-3 text-5xl text-primary">{seccion.icono}</div>
              {editando ? (
                <div className="flex flex-1 flex-col gap-2">
                  <input className="rounded border border-input bg-background px-2 py-1 text-xs" placeholder="Nivel" value={f.nivel ?? ""} onChange={(e) => editarFicha(i, { nivel: e.target.value })} />
                  <input className="font-display rounded border border-input bg-background px-2 py-1 text-xl" value={f.titulo} onChange={(e) => editarFicha(i, { titulo: e.target.value })} />
                  <textarea className="flex-1 rounded border border-input bg-background px-2 py-1 text-sm" rows={3} value={f.descripcion} onChange={(e) => editarFicha(i, { descripcion: e.target.value })} />
                  {f.enlaces.map((e, k) => (
                    <div key={k} className="flex gap-1">
                      <input className="w-1/2 rounded border border-input bg-background px-2 py-1 text-xs" value={e.etiqueta}
                        onChange={(ev) => editarFicha(i, { enlaces: f.enlaces.map((x, m) => m === k ? { ...x, etiqueta: ev.target.value } : x) })} />
                      <input className="w-1/2 rounded border border-input bg-background px-2 py-1 text-xs" value={e.url}
                        onChange={(ev) => editarFicha(i, { enlaces: f.enlaces.map((x, m) => m === k ? { ...x, url: ev.target.value, ver: x.ver ? ev.target.value.replace("lichess.org/study/", "lichess.org/study/embed/") : undefined } : x) })} />
                    </div>
                  ))}
                  <div className="flex gap-2 text-xs">
                    <button className="rounded bg-secondary px-2 py-1" onClick={() => editarFicha(i, { enlaces: [...f.enlaces, { etiqueta: "Nuevo enlace", url: "https://", ver: undefined }] })}>+ Enlace</button>
                    <button className="rounded bg-destructive px-2 py-1 text-destructive-foreground" onClick={() => confirm("¿Borrar ficha?") && guardar(secciones.map((s) => s.id !== activa ? s : { ...s, fichas: s.fichas.filter((_, j) => j !== i) }))}>Borrar ficha</button>
                  </div>
                </div>
              ) : (
                <>
                  {f.nivel && <span className="mb-2 w-fit rounded bg-muted px-2 py-0.5 text-xs text-muted-foreground">{f.nivel}</span>}
                  <h3 className="font-display text-2xl">{f.titulo}</h3>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground">{f.descripcion}</p>
                </>
              )}
              <div className="mt-5 flex flex-col gap-2">
                {f.enlaces.map((e) =>
                  e.ver ? (
                    <button
                      key={e.url}
                      onClick={() => setVisor({ titulo: e.etiqueta, url: e.ver!, externo: e.url })}
                      className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
                    >
                      {e.etiqueta}
                    </button>
                  ) : e.url === "/ficha-ruy-lopez" || e.url === "/ficha-italiana" || e.url === "/ficha-maestros-italianos" ? (
                    <Link key={e.url} to={e.url}
                      className="rounded-md bg-primary px-4 py-2 text-center text-sm font-medium text-primary-foreground hover:opacity-90">
                      {e.etiqueta}
                    </Link>
                  ) : e.url.startsWith("/ficha/") ? (
                    <Link key={e.url} to="/ficha/$id" params={{ id: e.url.slice(7) }}
                      className="rounded-md bg-primary px-4 py-2 text-center text-sm font-medium text-primary-foreground hover:opacity-90">
                      {e.etiqueta}
                    </Link>
                  ) : (
                    <button key={e.url} onClick={() => setVisor({ titulo: f.titulo, url: e.url, externo: e.url })}
                      className="rounded-md bg-primary px-4 py-2 text-center text-sm font-medium text-primary-foreground hover:opacity-90">
                      {e.etiqueta}
                    </button>
                  ),
                )}
              </div>
            </article>
          ))}
          {editando ? (
            <button onClick={() => guardar(secciones.map((s) => s.id !== activa ? s : { ...s, fichas: [...s.fichas, { titulo: "Nueva ficha", nivel: `Nivel ${s.fichas.length + 1}`, descripcion: "Descripción", enlaces: [] }] }))}
              className="flex min-h-48 items-center justify-center rounded-lg border-2 border-dashed border-primary p-6 text-primary">+ Añadir ficha / nivel</button>
          ) : (
            <div className="flex min-h-48 items-center justify-center rounded-lg border-2 border-dashed border-border p-6 text-center text-sm text-muted-foreground">
              Próximamente: nuevas fichas y niveles
            </div>
          )}
        </div>
      </main>

      {visor && (
        <div className="fixed inset-0 z-50 flex flex-col bg-background/95 p-4">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="font-display text-xl">{visor.titulo}</h3>
            <div className="flex gap-2">
              <a href={visor.externo} target="_blank" rel="noreferrer" className="rounded-md bg-secondary px-3 py-2 text-sm">Abrir aparte ↗</a>
              <button onClick={() => setVisor(null)} className="rounded-md bg-primary px-3 py-2 text-sm text-primary-foreground">Cerrar ✕</button>
            </div>
          </div>
          <iframe src={visor.url} title={visor.titulo} className="w-full flex-1 rounded-lg border border-border bg-card" />
        </div>
      )}
    </div>
  );
}
