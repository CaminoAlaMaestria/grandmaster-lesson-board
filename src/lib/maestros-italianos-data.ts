// Datos de la ficha «Maestros italianos» (Boi, Leonardo da Cutri y Greco). Contenido para niños.
import { Chess } from "chess.js";
import type { Board, Milestone } from "@/lib/ruy-data";

/** Tablero (formato de la ficha de Ruy López) a partir de una posición FEN o de jugadas. */
export function boardFromChess(c: Chess): Board {
  return c.board().map((row) => row.map((p) => (p ? (p.color === "w" ? p.type.toUpperCase() : p.type) : null)));
}
export function afterMoves(san: string[]): Chess {
  const c = new Chess();
  for (const m of san) c.move(m);
  return c;
}
const fen = (f: string) => boardFromChess(new Chess(f));
const moves = (s: string) => boardFromChess(afterMoves(s.split(" ")));

// Partida de Greco (1620), Apertura Italiana: hasta justo antes del mate final 20.Df7#.
const GRECO_1620 =
  "e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d4 exd4 cxd4 Bb4+ Nc3 Nxe4 O-O Nxc3 bxc3 Bxc3 Qb3 Bxa1 Bxf7+ Kf8 Bg5 Ne7 Ne5 Bxd4 Bg6 d5 Qf3+ Bf5 Bxf5 Bxe5 Be6+ Bf6 Bxf6 gxf6 Qxf6+ Ke8";

export const TIMELINE: Milestone[] = [
  {
    year: "1528", emoji: "👶", title: "Nace Paolo Boi",
    text: "En Siracusa, una ciudad de la isla de Sicilia (Italia), nace Paolo Boi. De mayor le llamarán «el Siracusano».",
    puzzle: {
      question: "El pequeño Paolo aprende la primera jugada. ¿Cuál ayuda más a dominar el centro?",
      board: boardFromChess(new Chess()),
      highlight: ["e4"],
      options: ["El peón del rey avanza dos casillas (e4)", "El peón de la torre da un pasito (a3)", "El caballo va a la esquina (Ch3)"],
      answer: 0,
      explanation: "¡Muy bien! El peón de e4 ocupa el centro y abre la puerta a la dama y al alfil.",
    },
  },
  {
    year: "≈1542", emoji: "🧒", title: "Nace Leonardo da Cutri",
    text: "En Cutri, un pueblo de Calabria (sur de Italia), nace Leonardo. Era tan bajito que le apodaron «Il Puttino»: ¡el Pequeñín!",
    puzzle: {
      question: "Tras 1.e4 e5 2.Cf3 el caballo blanco ataca el peón de e5. ¿Cuál es la mejor defensa?",
      board: moves("e4 e5 Nf3"),
      highlight: ["c6"],
      options: ["El caballo negro sale a c6 (Cc6)", "El peón avanza a f6 (f6)", "El peón de la torre avanza (h6)"],
      answer: 0,
      explanation: "¡Eso es! El caballo de c6 protege el peón y además sale a jugar. ¡Pieza que sale, pieza que ayuda!",
    },
  },
  {
    year: "1560", emoji: "😢", title: "Leonardo pierde en Roma",
    text: "El joven Leonardo juega en Roma contra Ruy López y pierde. Defendió su peón con 2...f6, ¡una jugada muy floja! Pero aprendió la lección.",
    puzzle: {
      question: "1.e4 e5 2.Cf3 f6 3.Cxe5 fxe5. ¡Las negras se han comido el caballo! ¿Cómo atacan ahora las blancas?",
      board: moves("e4 e5 Nf3 f6 Nxe5 fxe5"),
      highlight: ["h5"],
      options: ["La dama sale a h5 con jaque (Dh5+)", "El peón avanza a d3 (d3)", "El rey da un paseo (Re2)"],
      answer: 0,
      explanation: "¡Jaque! La dama ataca al rey por la diagonal que dejó abierta el peón de f6. Leonardo aprendió: ¡no abras la puerta de tu rey!",
    },
  },
  {
    year: "1575", emoji: "👑", title: "Duelo en Madrid ante el rey",
    text: "Leonardo y Paolo viajan a Madrid. Delante del rey Felipe II juegan contra Ruy López… ¡y le ganan los dos! El rey les dio muchos premios. (Sus partidas de Madrid no se conservan; este acertijo es de su estilo).",
    puzzle: {
      question: "¡Tenedor! Juegan blancas. ¿A dónde salta el caballo para atacar al rey y a la torre a la vez?",
      board: fen("r3k3/8/8/3N4/8/8/8/4K3 w - - 0 1"),
      highlight: ["c7"],
      options: ["A c7, dando jaque (Cc7+)", "A f6, dando jaque (Cf6+)", "A e3, de vuelta a casa (Ce3)"],
      answer: 0,
      explanation: "¡Genial! Desde c7 el caballo ataca al rey de e8 y a la torre de a8. El rey se aparta… ¡y el caballo se come la torre!",
    },
  },
  {
    year: "≈1576", emoji: "🏴‍☠️", title: "Paolo y los piratas",
    text: "Cuenta la leyenda que unos piratas capturaron a Paolo en el mar. ¡Jugó al ajedrez con su jefe, le ganó y así consiguió la libertad!",
    puzzle: {
      question: "Para ser libre, Paolo tiene que dar jaque mate en una. ¿Qué jugada es?",
      board: fen("6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1"),
      highlight: ["a8"],
      options: ["La torre sube hasta a8: ¡mate! (Ta8#)", "El peón avanza a h3 (h3)", "La torre va a a7 (Ta7)"],
      answer: 0,
      explanation: "¡Jaque mate del pasillo! El rey negro no puede escapar porque sus propios peones le tapan la salida. ¡Paolo es libre! ⛵",
    },
  },
  {
    year: "≈1600", emoji: "🌱", title: "Nace Gioacchino Greco",
    text: "En Calabria, igual que Leonardo, nace Gioacchino Greco, «el Calabrés». Fue uno de los primeros que vivió de jugar al ajedrez.",
    puzzle: {
      question: "Greco adoraba la Apertura Italiana: 1.e4 e5 2.Cf3 Cc6… ¿a dónde va ahora su alfil favorito?",
      board: moves("e4 e5 Nf3 Nc6"),
      highlight: ["c4"],
      options: ["A c4, mirando a f7 (Ac4)", "A e2, muy tímido (Ae2)", "A a6, regalándolo (Aa6)"],
      answer: 0,
      explanation: "¡Eso es la Apertura Italiana! Desde c4 el alfil apunta a f7, la casilla más débil del rey negro.",
    },
  },
  {
    year: "1620", emoji: "⚡", title: "La gran partida de Greco",
    text: "Greco viaja por París, Londres y Madrid ganando a nobles y reyes. En una de sus partidas más famosas, con la Apertura Italiana, sacrifica piezas para cazar al rey.",
    puzzle: {
      question: "Partida de Greco, jugada 20: ¡mate en una! ¿Qué juega la dama blanca?",
      board: moves(GRECO_1620),
      highlight: ["f7"],
      options: ["La dama va a f7: ¡mate! (Df7#)", "La dama se come la torre de h8 (Dxh8+)", "La dama va a e6 con jaque (De6+)"],
      answer: 0,
      explanation: "¡Jaque mate! La dama en f7 está protegida por el alfil de e6 y el rey negro no tiene adónde ir. ¡Pura magia italiana!",
    },
  },
  {
    year: "≈1634", emoji: "📜", title: "Los cuadernos de Greco",
    text: "Greco murió joven, en un viaje a América. Pero dejó cuadernos llenos de partidas y trampas que se siguen estudiando hoy.",
    puzzle: {
      question: "Una trampa de sus cuadernos: 1.e4 e5 2.Cf3 Cc6 3.Ac4 Cf6 4.Cg5 h6?? ¿Cómo castigan las blancas?",
      board: moves("e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 h6"),
      highlight: ["f7"],
      options: ["El caballo se come f7 (Cxf7)", "El caballo vuelve a f3 (Cf3)", "El peón avanza a h4 (h4)"],
      answer: 0,
      explanation: "¡Bravo! El caballo en f7 ataca a la dama de d8 y a la torre de h8 a la vez. ¡Un tenedor en la casilla débil!",
    },
  },
];

/** Jugadas para la sección «¡A jugar!». */
export interface Paso { san: string; nombre: string; who: string; emoji: string; text: string; tip: string; eval: number }

export const APERTURA: Paso[] = [
  { san: "e4", nombre: "1. e4", who: "⚪ Blancas", emoji: "🚀", text: "El peón del rey avanza dos casillas y ocupa el centro.", tip: "¡Quien manda en el centro, manda en la partida!", eval: 0.2 },
  { san: "e5", nombre: "1... e5", who: "⚫ Negras", emoji: "🪞", text: "Las negras responden igual: su peón también va al centro.", tip: "Centro contra centro: ¡empate!", eval: 0.1 },
  { san: "Nf3", nombre: "2. Cf3", who: "⚪ Blancas", emoji: "🐴", text: "Sale el caballo y ataca el peón de e5.", tip: "Saca primero caballos y alfiles.", eval: 0.2 },
  { san: "Nc6", nombre: "2... Cc6", who: "⚫ Negras", emoji: "🛡️", text: "El caballo negro protege a su peón.", tip: "Cada pieza que sale, defiende.", eval: 0.2 },
  { san: "Bc4", nombre: "3. Ac4", who: "⚪ Blancas", emoji: "🇮🇹", text: "¡LA APERTURA ITALIANA! El alfil apunta a f7, la casilla más débil del rey negro.", tip: "f7 solo la defiende el rey: ¡es su punto flaco!", eval: 0.3 },
  { san: "Bc5", nombre: "3... Ac5", who: "⚫ Negras", emoji: "🪞", text: "El alfil negro copia la idea y apunta a f2. Esto se llama «Giuoco Piano»: ¡juego tranquilo!", tip: "Los dos alfiles se miran como espejos.", eval: 0.3 },
  { san: "c3", nombre: "4. c3", who: "⚪ Blancas", emoji: "🧱", text: "Un peoncito prepara d4 para conquistar el centro.", tip: "Primero preparas, después atacas.", eval: 0.3 },
  { san: "Nf6", nombre: "4... Cf6", who: "⚫ Negras", emoji: "🐎", text: "Sale el otro caballo negro y ataca el peón de e4.", tip: "¡Contraataque!", eval: 0.2 },
  { san: "d4", nombre: "5. d4", who: "⚪ Blancas", emoji: "💥", text: "¡Ahora sí! Dos peones blancos en el centro. Así jugaba Greco.", tip: "Peones en el centro = piezas con espacio.", eval: 0.3 },
];

export const CELADA: Paso[] = [
  { san: "e4", nombre: "1. e4", who: "⚪ Blancas", emoji: "🚀", text: "Empezamos como siempre.", tip: "", eval: 0.2 },
  { san: "e5", nombre: "1... e5", who: "⚫ Negras", emoji: "🪞", text: "Las negras también.", tip: "", eval: 0.1 },
  { san: "Nf3", nombre: "2. Cf3", who: "⚪ Blancas", emoji: "🐴", text: "Sale el caballo.", tip: "", eval: 0.2 },
  { san: "Nc6", nombre: "2... Cc6", who: "⚫ Negras", emoji: "🛡️", text: "El caballo negro defiende.", tip: "", eval: 0.2 },
  { san: "Bc4", nombre: "3. Ac4", who: "⚪ Blancas", emoji: "🇮🇹", text: "La Apertura Italiana: el alfil mira a f7.", tip: "", eval: 0.3 },
  { san: "Nf6", nombre: "3... Cf6", who: "⚫ Negras", emoji: "🐎", text: "El caballo negro ataca e4.", tip: "", eval: 0.2 },
  { san: "Ng5", nombre: "4. Cg5", who: "⚪ Blancas", emoji: "🎯", text: "¡El caballo salta a g5! Ahora caballo y alfil atacan juntos f7.", tip: "Dos atacantes contra un defensor…", eval: 0.3 },
  { san: "h6", nombre: "4... h6??", who: "⚫ Negras", emoji: "😬", text: "¡Error! Las negras echan al caballo, pero se olvidan de defender f7. (Lo correcto era 4...d5).", tip: "¡Antes de mover, mira qué amenaza tu rival!", eval: 2 },
  { san: "Nxf7", nombre: "5. Cxf7!", who: "⚪ Blancas", emoji: "🍴", text: "¡TENEDOR! El caballo se come f7 y ataca a la vez a la dama (d8) y a la torre (h8).", tip: "¡Ya has caído en la celada de Greco!", eval: 2.5 },
  { san: "Qe7", nombre: "5... De7", who: "⚫ Negras", emoji: "🏃", text: "La dama negra se salva…", tip: "", eval: 2.5 },
  { san: "Nxh8", nombre: "6. Cxh8", who: "⚪ Blancas", emoji: "🏆", text: "…¡y el caballo se come la torre! Las blancas ganan mucho material.", tip: "Una torre vale 5 peones: ¡gran botín!", eval: 3 },
];

export const FACTS = [
  { emoji: "🙈", text: "Paolo Boi jugaba a ciegas: ¡hasta tres partidas a la vez sin mirar el tablero!" },
  { emoji: "🏴‍☠️", text: "Según la leyenda, Boi ganó su libertad jugando al ajedrez con unos piratas." },
  { emoji: "🤏", text: "A Leonardo le llamaban «Il Puttino», el Pequeñín, porque era muy bajito… ¡pero un gigante en el tablero!" },
  { emoji: "👑", text: "En 1575, el rey Felipe II premió a Leonardo y Boi con regalos y dinero por ganar a Ruy López." },
  { emoji: "✍️", text: "Greco escribía sus partidas a mano en cuadernos y las regalaba (o vendía) a nobles ricos." },
  { emoji: "🌍", text: "Greco viajó a París, Londres y Madrid, y murió en un viaje a América. ¡Un aventurero del ajedrez!" },
];

export const LEGACY = [
  { emoji: "⚔️", title: "El ajedrez de ataque", text: "La escuela italiana enseñó a sacar rápido las piezas y atacar al rey sin miedo." },
  { emoji: "🇮🇹", title: "La Apertura Italiana", text: "Su alfil en c4 mirando a f7 se juega hoy en todos los colegios y torneos del mundo." },
  { emoji: "📜", title: "Las primeras partidas guardadas", text: "Las partidas de Greco son de las más antiguas que conservamos completas. ¡Se estudian 400 años después!" },
  { emoji: "🪤", title: "Trampas y celadas", text: "Nos dejaron trampas famosas para aprender a mirar siempre las amenazas del rival." },
];
