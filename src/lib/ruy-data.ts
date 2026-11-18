// Datos compartidos de la ficha de Ruy López (contenido para niños).

export type Board = (string | null)[][];

export const START: string[] = [
  "rnbqkbnr", "pppppppp", "........", "........", "........", "........", "PPPPPPPP", "RNBQKBNR",
];

export const GLYPH: Record<string, string> = {
  K: "♔", Q: "♕", R: "♖", B: "♗", N: "♘", P: "♙", k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟",
};

export const sq = (s: string) => [8 - Number(s[1]), s.charCodeAt(0) - 97] as const;

export interface Move {
  from: string;
  to: string;
  rook?: [string, string];
  name: string;
  who: string;
  emoji: string;
  text: string;
  tip: string;
  /** Ventaja de las blancas tras la jugada, de -3 (negras ganan) a +3 (blancas ganan). */
  eval: number;
}

export const MOVES: Move[] = [
  { from: "e2", to: "e4", name: "1. e4", who: "⚪ Blancas", emoji: "🚀", text: "¡El peón del rey avanza dos casillas! Así ocupa el centro del tablero y abre camino para que salgan el alfil y la dama. ¡Es como abrir la puerta de casa!", tip: "El centro del tablero es la plaza del pueblo: ¡quien la controla manda!", eval: 0 },
  { from: "e7", to: "e5", name: "1... e5", who: "⚫ Negras", emoji: "🪞", text: "Las negras copian la idea: su peón también va al centro. ¡Ninguno quiere dejarle el centro al otro!", tip: "Con dos peones en el centro, el tablero está parejo.", eval: 0 },
  { from: "g1", to: "f3", name: "2. Cf3", who: "⚪ Blancas", emoji: "🐴", text: "¡Sale el caballo! Salta y amenaza al peón negro de e5. Los caballos son más fuertes cerca del centro.", tip: "Saca los caballos y alfiles pronto: ¡las piezas tienen que ver el mundo!", eval: 0.1 },
  { from: "b8", to: "c6", name: "2... Cc6", who: "⚫ Negras", emoji: "🛡️", text: "El caballo negro salta para proteger a su peón. ¡Es su guardaespaldas!", tip: "Cada pieza que sale, defiende. ¡Nadie deja a su peón solito!", eval: 0.1 },
  { from: "f1", to: "b5", name: "3. Ab5", who: "⚪ Blancas", emoji: "⭐", text: "¡LA JUGADA DE RUY LÓPEZ! El alfil viaja en diagonal y molesta al caballo que protege el peón. ¡Esta es la famosa Apertura Española!", tip: "Ruy López ataca al guardaespaldas: si el guardaespaldas se va, ¡el peón del centro cae!", eval: 0.2 },
  { from: "a7", to: "a6", name: "3... a6", who: "⚫ Negras", emoji: "🙋", text: "Un peoncito negro le dice al alfil: «¿Qué haces aquí? ¡Vete o te atrapo!». Es la respuesta más popular.", tip: "Los peones son pequeños pero valientes: ¡también pueden echar a las piezas!", eval: 0.2 },
  { from: "b5", to: "a4", name: "4. Aa4", who: "⚪ Blancas", emoji: "↩️", text: "El alfil da un pasito atrás, pero sigue mirando al caballo. ¡Listo y a salvo!", tip: "A veces retroceder no es huir: ¡es seguir acechando!", eval: 0.2 },
  { from: "g8", to: "f6", name: "4... Cf6", who: "⚫ Negras", emoji: "🐎", text: "Sale el otro caballo negro y ataca al peón blanco de e4. ¡Contraataque!", tip: "¡Si tú me atacas, yo te ataco! El ajedrez también es un diálogo.", eval: 0.2 },
  { from: "e1", to: "g1", rook: ["h1", "f1"], name: "5. O-O", who: "⚪ Blancas", emoji: "🏰", text: "¡ENROQUE! El rey se esconde en su castillo y la torre sale a ayudar. Es la única jugada donde se mueven dos piezas a la vez.", tip: "El rey feliz en su castillo y la torre ¡ya en el centro del juego!", eval: 0.3 },
];

export function boardAt(n: number): Board {
  const b: Board = START.map((r) => r.split("").map((c) => (c === "." ? null : c)));
  for (let i = 0; i < n; i++) {
    const m = MOVES[i]!;
    const pairs: string[][] = [[m.from, m.to], ...(m.rook ? [m.rook] : [])];
    for (const [f, t] of pairs) {
      const [fr, fc] = sq(f!); const [tr, tc] = sq(t!);
      b[tr]![tc] = b[fr]![fc] ?? null; b[fr]![fc] = null;
    }
  }
  return b;
}

function board(rows: string[]): Board {
  return rows.map((r) => r.split("").map((c) => (c === "." ? null : c)));
}

export interface Puzzle {
  question: string;
  board: Board;
  highlight: string[];
  options: string[];
  answer: number;
  explanation: string;
}

export interface Milestone {
  year: string;
  emoji: string;
  title: string;
  text: string;
  puzzle: Puzzle;
}

export const TIMELINE: Milestone[] = [
  {
    year: "≈1530", emoji: "👶", title: "Nace Ruy",
    text: "Nace en Zafra (Extremadura, España). ¡Un niño que un día sería famoso!",
    puzzle: {
      question: "Ruy aprende a jugar. Las blancas mueven: ¿qué jugada ayuda más a dominar el centro?",
      board: board(START),
      highlight: ["e4"],
      options: ["El peón del rey salta dos casillas (e4)", "El caballo de la esquina sale (Ca3)", "El peón de la torre da un pasito (h3)"],
      answer: 0,
      explanation: "¡Correcto! El centro del tablero es como la plaza del pueblo: quien la controla manda. El peón de e4 deja paso libre a la dama y al alfil.",
    },
  },
  {
    year: "Joven", emoji: "⛪", title: "Se hace sacerdote",
    text: "Estudia mucho en Salamanca y se convierte en cura. ¡Pero su gran pasión era el ajedrez!",
    puzzle: {
      question: "Después de 1.e4 e5, ¿qué caballo blanco sale primero y amenaza el peón del centro?",
      board: boardAt(2),
      highlight: ["f3"],
      options: ["El caballo del rey (Cf3)", "El caballo de la torre (Ca3)", "El caballo de la torre hacia el rincón (Ch3)"],
      answer: 0,
      explanation: "¡Bien! El caballo de g1 salta a f3: ataca el peón de e5 y además defiende el centro. ¡Pieza que sale, cosa que hace!",
    },
  },
  {
    year: "1559", emoji: "🇮🇹", title: "Viaje a Roma",
    text: "Viaja a Italia y gana a los mejores jugadores de allí. ¡Todos quedan sorprendidos!",
    puzzle: {
      question: "¡Tenedor de caballo! Las blancas juegan y se comen dos piezas: ¿a dónde salta el caballito?",
      board: board(["r..qk..r", "ppp.pppp", "........", "....N...", "..BP....", "........", "PPP..PPP", "RN.QK.NR"]),
      highlight: ["f7"],
      options: ["Salta a f7 y captura el peón (Cxf7)", "Salta a d7 y captura el peón (Cxd7)", "Vuelve a casa en f3"],
      answer: 0,
      explanation: "¡Genial! Desde f7 el caballito ataca la dama (d8) y la torre (h8) ¡a la vez! A eso se le llama un «tenedor»: ¡dos platos con un solo palillo!",
    },
  },
  {
    year: "1560", emoji: "⚔️", title: "Duelo en Roma con Leonardo",
    text: "En Roma juega contra el joven italiano Leonardo da Cutri. En una partida famosa, las negras juegan 2...f6, ¡una jugada muy floja!",
    puzzle: {
      question: "Partida de Roma, 1560: tras 1.e4 e5 2.Cf3 f6, ¿cómo castigan las blancas ese peón de f6?",
      board: board(["rnbqkbnr", "pppp..pp", ".....p..", "....p...", "....P...", ".....N..", "PPPP.PPP", "RNBQKB.R"]),
      highlight: ["e5"],
      options: ["El caballo se come el peón de e5 (Cxe5)", "El peón de h avanza (h3)", "El rey da un paseo (Re2)"],
      answer: 0,
      explanation: "¡Muy bien! Si las negras se comen el caballo, la dama blanca sale a h5 con jaque y ataca sin parar. ¡Por eso Ruy López decía en su libro que 2...f6 es mala!",
    },
  },
  {
    year: "1560", emoji: "🎯", title: "El final de aquella partida",
    text: "Aquella partida de Roma terminó con un ataque precioso contra el rey negro, que salió a pasear por el centro del tablero.",
    puzzle: {
      question: "Mismo duelo de Roma, jugada 14: ¡las blancas dan jaque mate en una! ¿Con qué pieza?",
      board: board(["rn...bnr", "pbp..Q..", ".......k", "......qp", "...PP...", "........", "PPP..PP.", "RNB.K..R"]),
      highlight: ["h5"],
      options: ["La torre se come el peón de h5: ¡mate! (Txh5#)", "La dama se come el caballo de g8 (Dxg8)", "El peón avanza a d5"],
      answer: 0,
      explanation: "¡Jaque mate! La torre ataca al rey por la columna h y la dama de f7 le tapa las casillas de escape. ¡El rey que sale a pasear acaba atrapado!",
    },
  },
  {
    year: "1561", emoji: "📖", title: "Escribe su libro",
    text: "Publica uno de los primeros libros de ajedrez del mundo, con consejos para ganar.",
    puzzle: {
      question: "La partida está como en la Apertura Española. ¿Cuál es el refugio más seguro para el rey blanco?",
      board: boardAt(8),
      highlight: ["g1"],
      options: ["El enroque: ¡el rey se esconde en su castillo!", "El rey camina solito hacia el centro", "El rey salta como el caballo"],
      answer: 0,
      explanation: "¡Eso es! Con el enroque el rey se mete en su castillo (¡y de paso salen dos piezas!). Ruy López escribía en su libro lo importante que era proteger al rey.",
    },
  },
  {
    year: "1561", emoji: "🎁", title: "Inventa la palabra «gambito»",
    text: "En su libro usa la palabra «gambito» (de la zancadilla italiana): regalar un peón para atacar más rápido. ¡Hoy se usa en todo el mundo!",
    puzzle: {
      question: "Tras 1.e4 e5 2.f4 (el Gambito de Rey que estudió Ruy López), ¿qué regalan las blancas?",
      board: board(["rnbqkbnr", "pppp.ppp", "........", "....p...", "....PP..", "........", "PPPP..PP", "RNBQKBNR"]),
      highlight: ["f4"],
      options: ["El peón de f4, para abrir camino al ataque", "La dama, ¡porque sí!", "Nada, es solo un paseo"],
      answer: 0,
      explanation: "¡Exacto! Si el peón negro se come f4, las blancas abren la columna f y sacan sus piezas muy deprisa. ¡Un regalo con trampa!",
    },
  },
  {
    year: "1560s", emoji: "👑", title: "Amigo del rey",
    text: "El rey Felipe II le adora y le regala premios. ¡Era el mejor de su tiempo!",
    puzzle: {
      question: "El alfil blanco acaba de ir a b5 (¡la jugada de Ruy López!). ¿Por qué es tan lista esa jugada?",
      board: boardAt(5),
      highlight: ["b5"],
      options: ["Porque el alfil mira al caballo que defiende el peón del centro", "Porque el alfil quiere comerse el peón de h7", "Porque el alfil va a dormir a la esquina"],
      answer: 0,
      explanation: "¡Muy bien! El alfil «presiona» al caballo de c6, que es el guardaespaldas del peón de e5. Si el guardaespaldas se va… ¡el peón cae!",
    },
  },
  {
    year: "1575", emoji: "🏆", title: "Gran torneo",
    text: "Juega en Madrid un famoso torneo contra jugadores italianos. Ese duelo es de los primeros 'campeonatos'.",
    puzzle: {
      question: "¡Penúltimo reto! Las blancas juegan y dan jaque mate: ¿a dónde vuela la torre?",
      board: board(["......k.", ".....ppp", "......q.", "........", "........", "........", ".....PPP", "R....K.."]),
      highlight: ["a8"],
      options: ["La torre vuela a a8: ¡jaque mate! 🏆", "La torre sube a a7", "La torre se queda en casa"],
      answer: 0,
      explanation: "¡Bravo, gran maestro! La torre ataca en la octava fila y el rey negro no puede escapar: sus propios peones le tapan la salida. ¡Mate de la primera fila!",
    },
  },
  {
    year: "1561", emoji: "🌞", title: "El truco del sol en los ojos",
    text: "En su libro, Ruy López aconsejaba colocar el tablero para que el sol diera en la cara del rival. ¡Deslumbrado, no vería bien tus trampas! 😎",
    puzzle: {
      question: "¡Último reto! El rival, cegado por el sol, no ve que su dama está en peligro. ¿Qué pieza blanca se la come?",
      board: board(["......k.", ".....pqp", "........", "........", "........", "..B.....", ".....PPP", "......K."]),
      highlight: ["g7"],
      options: ["El alfil cruza la diagonal y se come la dama (Axg7)", "El rey sale a pasear (Rf1)", "El peón de h avanza (h3)"],
      answer: 0,
      explanation: "¡Bravo! Desde c3 el alfil mira por la diagonal larga hasta g7 y se come la dama. Ruy López era un pillo: con el sol en los ojos, ¡el rival no vio venir al alfil! ☀️",
    },
  },
];

export const FACTS = [
  { emoji: "🌞", text: "Recomendaba poner el tablero para que el sol diera en los ojos del rival. ¡Qué pillo!" },
  { emoji: "🍽️", text: "Decía que era mejor jugar con el rival después de que hubiera comido mucho… ¡para que tuviera sueño!" },
  { emoji: "🌍", text: "Su apertura se juega HOY en todo el mundo, ¡casi 500 años después!" },
  { emoji: "🗣️", text: "En inglés la Apertura Española se llama «Ruy Lopez». ¡Su nombre es famoso en muchos idiomas!" },
  { emoji: "🐑", text: "En su época se decía «alfil» porque viene del árabe y significa «elefante». 🐘" },
  { emoji: "🎁", text: "Dicen que el rey Felipe II le regaló una cadena de oro por ser tan buen jugador." },
];

export const LEGACY = [
  { emoji: "♟️", title: "La Apertura Española", text: "Su gran invento se juega HOY en todos los países, ¡casi 500 años después! Los campeones del mundo la usan en sus partidas más importantes." },
  { emoji: "📖", title: "Su libro de 1561", text: "Escribió «Libro de la invención liberal y arte del juego del ajedrez»: uno de los primeros grandes libros de ajedrez. ¡Fue traducido a muchísimos idiomas, un best-seller del siglo XVI!" },
  { emoji: "🧠", title: "Enseñó a pensar", text: "Antes de él, muchos jugaban a lo loco. Ruy López estudió las aperturas y escribió consejos: ayudó a que el ajedrez se jugara ¡con la cabeza!" },
  { emoji: "🏫", title: "Su nombre vive", text: "Clubes, torneos y escuelas llevan su nombre. En su Zafra natal se celebra un torneo internacional «Ruy López» cada año. ¡Un héroe local mundial!" },
];

export const PODCAST = {
  title: "Ruy López de Segura, el clérigo que enseñó ajedrez a Felipe II",
  show: "El Rincón del Ajedrez",
  durationSec: 2200, // 36:40
  feedUrl: "https://www.ivoox.com/ruy-lopez-segura-clerigo-enseno_mf_19349921_feed_1.mp3",
  pageUrl: "https://go.ivoox.com/rf/19349921",
};
