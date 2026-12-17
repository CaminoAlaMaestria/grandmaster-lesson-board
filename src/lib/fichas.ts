export type Paso = {
  tipo: "texto" | "quiz" | "jugada";
  titulo: string;
  texto: string;
  fen?: string | undefined;
  marcas?: string[] | undefined;
  flechas?: string[] | undefined;
  opciones?: string[] | undefined;
  correcta?: number | undefined;
  sol?: string[] | undefined;
  /** Solución de varias jugadas: alumno, rival, alumno… Si existe, manda sobre `sol`. */
  linea?: string[] | undefined;
  pista?: string | undefined;
};
export type FichaInteractiva = { titulo: string; fuente: string; pasos: Paso[] };

export const FICHAS: Record<string, FichaInteractiva> = {
 "consejos-rey-enigma": {
  "titulo": "Nivel 1 — 10 consejos para mejorar (Parte 1)",
  "fuente": "Estudio de Lichess de Rey Enigma",
  "pasos": [
   {
    "tipo": "texto",
    "titulo": "10 consejos para mejorar (Parte 1)",
    "texto": "Estudio de Rey Enigma (Lichess). Mira cada posición: las casillas marcadas y las flechas te enseñan la idea. Después responde las preguntas y haz las jugadas.",
    "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
   },
   {
    "tipo": "texto",
    "titulo": "Consejo 1: Cambios y piezas activas",
    "texto": "❌NO CAMBIES UNA PIEZA DESARROLLADA POR UNA NO DESARROLLADA.",
    "fen": "rnbq1rk1/pp2bppp/4pn2/2pp4/3P1B2/2P1PN2/PP1N1PPP/R2QKB1R w KQ - 0 1",
    "marcas": [
     "f4",
     "b8",
     "e3",
     "d7",
     "c6",
     "a6"
    ],
    "flechas": [
     "f4b8",
     "f4g3",
     "f4h6",
     "f4e3"
    ]
   },
   {
    "tipo": "quiz",
    "titulo": "Pregunta 1",
    "texto": "¿Qué consejo enseña esta posición?",
    "fen": "rnbq1rk1/pp2bppp/4pn2/2pp4/3P1B2/2P1PN2/PP1N1PPP/R2QKB1R w KQ - 0 1",
    "marcas": [
     "f4",
     "b8",
     "e3",
     "d7",
     "c6",
     "a6"
    ],
    "opciones": [
     "✅DESARROLLA TUS PIEZAS LO MÁS RÁPIDO POSIBLE.",
     "❌NO CAMBIES UNA PIEZA DESARROLLADA POR UNA NO DESARROLLADA.",
     "✅ENROCA LO ANTES POSIBLE."
    ],
    "correcta": 1
   },
   {
    "tipo": "texto",
    "titulo": "Consejo 2: Desarrollo y pérdida de tiempos",
    "texto": "❌NO MUEVAS DOS VECES LA MISMA PIEZA DURANTE LA APERTURA.",
    "fen": "r1bq1rk1/pp2bppp/2n1pn2/2pp4/3P1B2/2PBPN2/PP1N1PPP/R2QK2R w KQ - 0 1",
    "marcas": [
     "d3"
    ],
    "flechas": [
     "d3b5",
     "e1g1"
    ]
   },
   {
    "tipo": "quiz",
    "titulo": "Pregunta 2",
    "texto": "¿Qué consejo enseña esta posición?",
    "fen": "r1bq1rk1/pp2bppp/2n1pn2/2pp4/3P1B2/2PBPN2/PP1N1PPP/R2QK2R w KQ - 0 1",
    "marcas": [
     "d3"
    ],
    "opciones": [
     "✅INTENTA QUE TU RIVAL NO SE ENROQUE.",
     "❌NO MUEVAS DOS VECES LA MISMA PIEZA DURANTE LA APERTURA.",
     "❌NO CAMBIES UNA PIEZA DESARROLLADA POR UNA NO DESARROLLADA."
    ],
    "correcta": 1
   },
   {
    "tipo": "texto",
    "titulo": "Consejo 3: Incordiar al Rey",
    "texto": "✅INTENTA QUE TU RIVAL NO SE ENROQUE.",
    "fen": "r1bqk2r/pp3pbp/2n1pnp1/3p4/3P4/1P3N2/P1PNBPPP/R1BQ1RK1 w kq - 0 1",
    "marcas": [
     "e8",
     "c1"
    ],
    "flechas": [
     "c1a3",
     "e8g8"
    ]
   },
   {
    "tipo": "quiz",
    "titulo": "Pregunta 3",
    "texto": "¿Qué consejo enseña esta posición?",
    "fen": "r1bqk2r/pp3pbp/2n1pnp1/3p4/3P4/1P3N2/P1PNBPPP/R1BQ1RK1 w kq - 0 1",
    "marcas": [
     "e8",
     "c1"
    ],
    "opciones": [
     "✅INTENTA QUE TU RIVAL NO SE ENROQUE.",
     "✅DESARROLLA TUS PIEZAS LO MÁS RÁPIDO POSIBLE.",
     "Planifica tus próximas jugada y elige el orden correcto"
    ],
    "correcta": 0
   },
   {
    "tipo": "jugada",
    "titulo": "¡Te toca! (Incordiar al Rey)",
    "texto": "Haz la jugada que sigue el consejo. Juegan las blancas.",
    "fen": "r1bqk2r/pp3pbp/2n1pnp1/3p4/3P4/1P3N2/P1PNBPPP/R1BQ1RK1 w kq - 0 1",
    "sol": [
     "c1a3"
    ],
    "pista": "Juega el alfil a a3: vigila f8 y el rey negro ya no puede enrocar."
   },
   {
    "tipo": "texto",
    "titulo": "Consejo 4: Desarrollo y seguridad",
    "texto": "✅ENROCA LO ANTES POSIBLE.",
    "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
    "marcas": [],
    "flechas": [
     "e1g1",
     "f3g5",
     "d2d4"
    ]
   },
   {
    "tipo": "quiz",
    "titulo": "Pregunta 4",
    "texto": "¿Qué consejo enseña esta posición?",
    "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
    "marcas": [],
    "opciones": [
     "✅ENROCA LO ANTES POSIBLE.",
     "Planifica tus próximas jugada y elige el orden correcto",
     "✅SI TU RIVAL NO ESTÁ ENROCADO INTENTA BUSCAR RUPTURAS DE PEONES EN EL CENTRO."
    ],
    "correcta": 0
   },
   {
    "tipo": "jugada",
    "titulo": "¡Te toca! (Desarrollo y seguridad)",
    "texto": "Haz la jugada que sigue el consejo. Juegan las blancas.",
    "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 1",
    "sol": [
     "e1g1"
    ],
    "pista": "Enroca corto: el rey se pone a salvo y la torre entra en juego."
   },
   {
    "tipo": "texto",
    "titulo": "Consejo 5: Desarrollo y movilización",
    "texto": "✅DESARROLLA TUS PIEZAS LO MÁS RÁPIDO POSIBLE.",
    "fen": "r1bqkb1r/2p2ppp/ppnp1n2/4p1B1/2B1P3/2NP1N2/PPP2PPP/R2Q1RK1 w kq - 0 1",
    "marcas": [
     "c3",
     "c4",
     "f3",
     "g5",
     "d3",
     "b2",
     "a2"
    ],
    "flechas": [
     "a2a4",
     "b2c3",
     "d3c4"
    ]
   },
   {
    "tipo": "quiz",
    "titulo": "Pregunta 5",
    "texto": "¿Qué consejo enseña esta posición?",
    "fen": "r1bqkb1r/2p2ppp/ppnp1n2/4p1B1/2B1P3/2NP1N2/PPP2PPP/R2Q1RK1 w kq - 0 1",
    "marcas": [
     "c3",
     "c4",
     "f3",
     "g5",
     "d3",
     "b2",
     "a2"
    ],
    "opciones": [
     "✅ENROCA LO ANTES POSIBLE.",
     "✅INTENTA QUE TU RIVAL NO SE ENROQUE.",
     "✅DESARROLLA TUS PIEZAS LO MÁS RÁPIDO POSIBLE."
    ],
    "correcta": 2
   },
   {
    "tipo": "texto",
    "titulo": "Consejo 6: Desarrollo y seguridad",
    "texto": "❌NO ABRAS LA POSICIÓN SI TIENES MENOS DESARROLLO.",
    "fen": "r1bqr1k1/ppp2ppp/2np1n2/P1b1p3/2B1P3/2P2N2/1PQP1PPP/RNB1K2R w Q - 0 1",
    "marcas": [
     "e1",
     "g8"
    ],
    "flechas": [
     "d2d4"
    ]
   },
   {
    "tipo": "quiz",
    "titulo": "Pregunta 6",
    "texto": "¿Qué consejo enseña esta posición?",
    "fen": "r1bqr1k1/ppp2ppp/2np1n2/P1b1p3/2B1P3/2P2N2/1PQP1PPP/RNB1K2R w Q - 0 1",
    "marcas": [
     "e1",
     "g8"
    ],
    "opciones": [
     "❌NO MUEVAS DOS VECES LA MISMA PIEZA DURANTE LA APERTURA.",
     "❌NO ABRAS LA POSICIÓN SI TIENES MENOS DESARROLLO.",
     "❌NO CAMBIES UNA PIEZA DESARROLLADA POR UNA NO DESARROLLADA."
    ],
    "correcta": 1
   },
   {
    "tipo": "texto",
    "titulo": "Consejo 7: Desarrollo y seguridad",
    "texto": "✅LA DAMA ES LA PIEZA MÁS PODEROSA PERO TAMBIÉN LA MÁS VULNERABLE, COL'ÓCALA DETRÁS DE TUS PEONES PARA QUE NO SEA ATACADA FÁCILMENTE.",
    "fen": "r2q1rk1/pbppbppp/1pn1pn2/6B1/2PP4/1QN1PN2/PP2BPPP/R3K2R w Q - 0 1",
    "marcas": [
     "b3"
    ],
    "flechas": [
     "c6a5",
     "b3c2"
    ]
   },
   {
    "tipo": "quiz",
    "titulo": "Pregunta 7",
    "texto": "¿Qué consejo enseña esta posición?",
    "fen": "r2q1rk1/pbppbppp/1pn1pn2/6B1/2PP4/1QN1PN2/PP2BPPP/R3K2R w Q - 0 1",
    "marcas": [
     "b3"
    ],
    "opciones": [
     "✅DESARROLLA TUS PIEZAS LO MÁS RÁPIDO POSIBLE.",
     "✅LA DAMA ES LA PIEZA MÁS PODEROSA PERO TAMBIÉN LA MÁS VULNERABLE, COL'ÓCALA DETRÁS DE TUS PEONES PARA QUE NO SEA ATACADA FÁCILMENTE.",
     "❌NO CAMBIES UNA PIEZA DESARROLLADA POR UNA NO DESARROLLADA."
    ],
    "correcta": 1
   },
   {
    "tipo": "jugada",
    "titulo": "¡Te toca! (Desarrollo y seguridad)",
    "texto": "Haz la jugada que sigue el consejo. Juegan las blancas.",
    "fen": "r2q1rk1/pbppbppp/1pn1pn2/6B1/2PP4/1QN1PN2/PP2BPPP/R3K2R w Q - 0 1",
    "sol": [
     "b3c2"
    ],
    "pista": "La dama está atacada por el caballo de a5: retírala a c2, una casilla segura."
   },
   {
    "tipo": "texto",
    "titulo": "Consejo 8: Cambios y piezas activas",
    "texto": "❌NO CAMBIES SIN MOTIVO UN ALFIL QUE ESTÁ CLAVANDO UN CABALLO.",
    "fen": "rn1q1rk1/pb3ppp/1p1bpn2/3p2B1/3P4/2NBPN2/PP3PPP/R2Q1RK1 w - - 0 1",
    "marcas": [],
    "flechas": [
     "g5f6"
    ]
   },
   {
    "tipo": "quiz",
    "titulo": "Pregunta 8",
    "texto": "¿Qué consejo enseña esta posición?",
    "fen": "rn1q1rk1/pb3ppp/1p1bpn2/3p2B1/3P4/2NBPN2/PP3PPP/R2Q1RK1 w - - 0 1",
    "marcas": [],
    "opciones": [
     "✅LA DAMA ES LA PIEZA MÁS PODEROSA PERO TAMBIÉN LA MÁS VULNERABLE, COL'ÓCALA DETRÁS DE TUS PEONES PARA QUE NO SEA ATACADA FÁCILMENTE.",
     "❌NO CAMBIES SIN MOTIVO UN ALFIL QUE ESTÁ CLAVANDO UN CABALLO.",
     "Planifica tus próximas jugada y elige el orden correcto"
    ],
    "correcta": 1
   },
   {
    "tipo": "texto",
    "titulo": "Consejo 9: Centro y abrir líneas",
    "texto": "✅SI TU RIVAL NO ESTÁ ENROCADO INTENTA BUSCAR RUPTURAS DE PEONES EN EL CENTRO.",
    "fen": "r2qkb1r/pbpp1ppp/1pn2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQR1K1 w kq - 0 1",
    "marcas": [
     "g1",
     "e8",
     "f7"
    ],
    "flechas": [
     "d2d4",
     "f3g5"
    ]
   },
   {
    "tipo": "quiz",
    "titulo": "Pregunta 9",
    "texto": "¿Qué consejo enseña esta posición?",
    "fen": "r2qkb1r/pbpp1ppp/1pn2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQR1K1 w kq - 0 1",
    "marcas": [
     "g1",
     "e8",
     "f7"
    ],
    "opciones": [
     "❌NO ABRAS LA POSICIÓN SI TIENES MENOS DESARROLLO.",
     "✅SI TU RIVAL NO ESTÁ ENROCADO INTENTA BUSCAR RUPTURAS DE PEONES EN EL CENTRO.",
     "✅INTENTA QUE TU RIVAL NO SE ENROQUE."
    ],
    "correcta": 1
   },
   {
    "tipo": "texto",
    "titulo": "Consejo 10: Desarrollo y control",
    "texto": "Planifica tus próximas jugada y elige el orden correcto",
    "fen": "rnbqkbnr/pp2pppp/8/3p4/3P4/8/PPP2PPP/RNBQKBNR w KQkq - 0 1",
    "marcas": [
     "e1",
     "b1"
    ],
    "flechas": [
     "f1d3",
     "c2c3",
     "g1f3",
     "c1g5",
     "e1g1",
     "b1d2"
    ]
   },
   {
    "tipo": "quiz",
    "titulo": "Pregunta 10",
    "texto": "¿Qué consejo enseña esta posición?",
    "fen": "rnbqkbnr/pp2pppp/8/3p4/3P4/8/PPP2PPP/RNBQKBNR w KQkq - 0 1",
    "marcas": [
     "e1",
     "b1"
    ],
    "opciones": [
     "Planifica tus próximas jugada y elige el orden correcto",
     "❌NO CAMBIES SIN MOTIVO UN ALFIL QUE ESTÁ CLAVANDO UN CABALLO.",
     "✅INTENTA QUE TU RIVAL NO SE ENROQUE."
    ],
    "correcta": 0
   }
  ]
 },
 "finales-basicos-1": {
  "titulo": "Finales básicos — Nivel 1",
  "fuente": "PDF «Finales básicos» (regla del cuadrado y Rey y peón contra Rey)",
  "pasos": [
   {
    "tipo": "texto",
    "titulo": "1. La regla del cuadrado",
    "texto": "Imagina un cuadrado desde el peón hasta su casilla de coronación. Si el rey contrario puede entrar en el cuadrado, atrapa al peón. Aquí el peón está en a4: el cuadrado va de a4 a a8 y de a8 a e8. Juegan las negras.",
    "fen": "8/8/5k2/8/P7/8/8/7K b - - 0 1",
    "marcas": [
     "a4",
     "a8",
     "e8",
     "e4"
    ],
    "flechas": [
     "a4a8",
     "f6e5"
    ]
   },
   {
    "tipo": "quiz",
    "titulo": "¿Atrapa el rey al peón?",
    "texto": "Juegan las negras: 1...Re5 2.a5 Rd5 3.a6 Rc6 4.a7 Rb7. ¿Qué pasa?",
    "fen": "8/8/5k2/8/P7/8/8/7K b - - 0 1",
    "opciones": [
     "El peón corona y ganan las blancas",
     "El rey negro entra en el cuadrado, se come el peón y son tablas",
     "Ganan las negras"
    ],
    "correcta": 1
   },
   {
    "tipo": "texto",
    "titulo": "La excepción: el doble paso",
    "texto": "Un peón en su casilla inicial puede avanzar dos casillas y “saltarse” un cuadrado. Así el rey que parecía dentro se queda fuera.",
    "fen": "8/7K/8/8/8/5k2/P7/8 w - - 0 1",
    "marcas": [
     "a4",
     "e4",
     "e8",
     "a8"
    ]
   },
   {
    "tipo": "jugada",
    "titulo": "¡Te toca! Corona el peón",
    "texto": "Juegan las blancas. Encuentra la jugada que deja al rey negro fuera del cuadrado.",
    "fen": "8/7K/8/8/8/5k2/P7/8 w - - 0 1",
    "sol": [
     "a2a4"
    ],
    "pista": "Avanza el peón dos casillas: 1.a4! y el rey negro ya no llega."
   },
   {
    "tipo": "texto",
    "titulo": "2. Rey y peón contra Rey",
    "texto": "Por regla general, el rey que tiene el peón debe ir por delante y el peón por detrás. Si el peón va delante, el rey defensor puede bloquearlo: 1.b6+ Rb7 2.Rb5 Rb8! (siempre al medio) 3.Rc6 Rc8 4.b7+ Rb8 5.Rb6 y tablas por ahogado.",
    "fen": "8/2k5/8/KP6/8/8/8/8 w - - 0 1",
    "flechas": [
     "b5b6"
    ]
   },
   {
    "tipo": "quiz",
    "titulo": "Siempre al medio",
    "texto": "Tras 1.b6+ Rb7 2.Rb5, ¿a qué casilla debe ir el rey negro para hacer tablas?",
    "fen": "1k6/8/1P6/1K6/8/8/8/8 b - - 0 1",
    "opciones": [
     "c8",
     "b8",
     "a8"
    ],
    "correcta": 1
   },
   {
    "tipo": "texto",
    "titulo": "La oposición",
    "texto": "Cuando el rey atacante se coloca delante del peón, enfrentado al rey rival con una casilla en medio (oposición), gana el control de las casillas y el peón corona.",
    "fen": "8/6k1/8/8/5KP1/8/8/8 w - - 0 1",
    "marcas": [
     "g7"
    ]
   },
   {
    "tipo": "jugada",
    "titulo": "¡Te toca! Toma la oposición",
    "texto": "Juegan las blancas y ganan. Coloca el rey delante del peón, frente al rey negro.",
    "fen": "8/6k1/8/8/5KP1/8/8/8 w - - 0 1",
    "sol": [
     "f4g5"
    ],
    "pista": "1.Rg5! Oposición: los reyes quedan frente a frente con una casilla en medio."
   },
   {
    "tipo": "quiz",
    "titulo": "El peón de torre",
    "texto": "Con un peón en la columna a o h, si el rey defensor llega a la esquina de coronación…",
    "fen": "7k/8/6K1/7P/8/8/8/8 w - - 0 1",
    "opciones": [
     "Siempre ganan las blancas",
     "Normalmente son tablas",
     "Ganan las negras"
    ],
    "correcta": 1
   }
  ]
 },
 "reglas-especiales-2": {
  "titulo": "Nivel 2 — Jugadas especiales, mates rápidos y tablas",
  "fuente": "Curso de ajedrez básico para alumnos (FEDA, Daniel Escobar)",
  "pasos": [
   {
    "tipo": "texto",
    "titulo": "Jugadas especiales",
    "texto": "Hoy aprenderás el enroque y la coronación. Después verás los mates rápidos que hay que evitar. Y al final, cuándo una partida es tablas.",
    "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
   },
   {
    "tipo": "texto",
    "titulo": "El enroque",
    "texto": "El enroque mueve el rey y la torre a la vez. Se hace con una mano y tocando primero el rey. Corto se escribe 0-0 y largo 0-0-0.",
    "fen": "r3k2r/pppq1ppp/2npbn2/2b1p3/2B1P3/2NPBN2/PPPQ1PPP/R3K2R w KQkq - 0 1",
    "flechas": [
     "e1g1",
     "h1f1",
     "e1c1",
     "a1d1"
    ],
    "marcas": [
     "g1",
     "c1"
    ]
   },
   {
    "tipo": "quiz",
    "titulo": "¿Cuándo NO puedes enrocar?",
    "texto": "Piensa en las reglas del enroque.",
    "opciones": [
     "Si ya has movido el rey o esa torre",
     "Si tienes los alfiles en casa",
     "Si ya has jugado 10 jugadas"
    ],
    "correcta": 0
   },
   {
    "tipo": "quiz",
    "titulo": "Otra regla del enroque",
    "texto": "El rey está en jaque. ¿Puede enrocar?",
    "opciones": [
     "Sí, para escapar",
     "No, primero hay que salir del jaque",
     "Solo el enroque largo"
    ],
    "correcta": 1
   },
   {
    "tipo": "jugada",
    "titulo": "¡Te toca! Enroca corto",
    "texto": "Juegan las blancas. Pon tu rey a salvo con el enroque corto: toca el rey y llévalo dos casillas.",
    "fen": "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4",
    "sol": [
     "e1g1"
    ],
    "pista": "Toca el rey de e1 y llévalo a g1."
   },
   {
    "tipo": "texto",
    "titulo": "Coronar",
    "texto": "Cuando un peón llega al final del tablero se cambia por otra pieza. Casi siempre elegimos la dama. ¡Nunca puede ser un rey!",
    "fen": "8/4P3/8/8/2k5/8/8/4K3 w - - 0 1",
    "flechas": [
     "e7e8"
    ],
    "marcas": [
     "e8"
    ]
   },
   {
    "tipo": "jugada",
    "titulo": "¡Te toca! Corona",
    "texto": "Juegan las blancas. Lleva el peón al final y conviértelo en dama.",
    "fen": "8/4P3/8/8/2k5/8/8/4K3 w - - 0 1",
    "sol": [
     "e7e8"
    ],
    "pista": "Avanza el peón de e7 a e8."
   },
   {
    "tipo": "texto",
    "titulo": "Mate del loco",
    "texto": "Es el mate más rápido: solo 2 jugadas. Pasa si las blancas abren su rey con f3 y g4.",
    "fen": "rnb1kbnr/pppp1ppp/8/4p3/6Pq/5P2/PPPPP2P/RNBQKBNR w KQkq - 1 3",
    "flechas": [
     "d8h4"
    ],
    "marcas": [
     "e1"
    ]
   },
   {
    "tipo": "jugada",
    "titulo": "¡Te toca! Mate del loco",
    "texto": "Juegan las negras. Las blancas jugaron f3 y g4. ¡Da mate en una!",
    "fen": "rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq g3 0 2",
    "sol": [
     "d8h4"
    ],
    "pista": "La dama negra va a h4."
   },
   {
    "tipo": "texto",
    "titulo": "Mate del pastor",
    "texto": "La dama y el alfil atacan juntos el peón de f7. Solo lo defiende el rey. ¡Cuidado con las amenazas!",
    "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4",
    "flechas": [
     "h5f7",
     "c4f7"
    ],
    "marcas": [
     "f7"
    ]
   },
   {
    "tipo": "jugada",
    "titulo": "¡Te toca! Mate del pastor",
    "texto": "Juegan las blancas. Las negras no vieron la amenaza. Da mate.",
    "fen": "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4",
    "sol": [
     "h5f7"
    ],
    "pista": "Come en f7 con la dama: el alfil la protege."
   },
   {
    "tipo": "quiz",
    "titulo": "¿Cómo se evita el pastor?",
    "texto": "¿Qué casilla tienes que vigilar?",
    "opciones": [
     "La casilla f7 (f2 si eres blanco)",
     "La casilla a7",
     "La casilla h8"
    ],
    "correcta": 0
   },
   {
    "tipo": "texto",
    "titulo": "Tablas por ahogado",
    "texto": "Si al que le toca no tiene ninguna jugada y no está en jaque, es ahogado. ¡Es tablas, nadie gana!",
    "fen": "7k/5Q2/6K1/8/8/8/8/8 b - - 0 1",
    "marcas": [
     "h8",
     "g8",
     "g7",
     "h7"
    ]
   },
   {
    "tipo": "quiz",
    "titulo": "¿Esto es mate o ahogado?",
    "texto": "Juegan las negras. Su rey no está en jaque y no puede moverse.",
    "opciones": [
     "Mate",
     "Ahogado: tablas",
     "Ganan las negras"
    ],
    "correcta": 1
   },
   {
    "tipo": "quiz",
    "titulo": "Rey contra rey y caballo",
    "texto": "Un bando solo tiene rey. El otro, rey y caballo.",
    "opciones": [
     "Ganan las del caballo",
     "Tablas: no se puede dar mate",
     "Hay que seguir 50 jugadas"
    ],
    "correcta": 1
   },
   {
    "tipo": "quiz",
    "titulo": "Jugadas ilegales",
    "texto": "¿Qué pasa si haces 3 jugadas ilegales?",
    "opciones": [
     "No pasa nada",
     "Pierdes la partida",
     "Repites la jugada"
    ],
    "correcta": 1
   }
  ]
 },
 "mates-frecuentes-3": {
  "titulo": "Nivel 3 — Mates frecuentes",
  "fuente": "Curso de ajedrez básico para profesores (FEDA, Daniel Escobar)",
  "pasos": [
   {
    "tipo": "texto",
    "titulo": "Mates con nombre",
    "texto": "Hay mates que se repiten mucho. Les ponemos nombre para recordarlos. ¡Vamos a aprender seis!",
    "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
   },
   {
    "tipo": "texto",
    "titulo": "Mate del beso",
    "texto": "La dama da mate pegada al rey. Otra pieza la defiende para que el rey no se la coma.",
    "fen": "k7/1Q6/1K6/8/8/8/8/8 b - - 0 1",
    "marcas": [
     "b7",
     "a8"
    ]
   },
   {
    "tipo": "jugada",
    "titulo": "¡Te toca! Mate del beso",
    "texto": "Juegan las blancas. Pon la dama pegada al rey negro, defendida por tu rey.",
    "fen": "k7/3Q4/1K6/8/8/8/8/8 w - - 0 1",
    "sol": [
     "d7b7",
     "d7a7"
    ],
    "pista": "La dama va a b7: tu rey la defiende."
   },
   {
    "tipo": "texto",
    "titulo": "Mate del tubo",
    "texto": "El rey está enrocado y sus peones le tapan la salida. Una torre en la última fila da mate.",
    "fen": "3R2k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1",
    "flechas": [
     "d8g8"
    ],
    "marcas": [
     "f7",
     "g7",
     "h7"
    ]
   },
   {
    "tipo": "jugada",
    "titulo": "¡Te toca! Mate del tubo",
    "texto": "Juegan las blancas. Los peones negros encierran a su rey. ¡Aprovéchalo!",
    "fen": "6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1",
    "sol": [
     "d1d8"
    ],
    "pista": "La torre sube hasta d8."
   },
   {
    "tipo": "quiz",
    "titulo": "¿Cómo se evita el tubo?",
    "texto": "Piensa en la salida del rey.",
    "opciones": [
     "Moviendo un peón para hacerle una casilla al rey",
     "Sacando el caballo",
     "No se puede evitar"
    ],
    "correcta": 0
   },
   {
    "tipo": "texto",
    "titulo": "Mate del pasillo",
    "texto": "La torre da mate en la columna del borde (a o h). El otro rey le cierra las salidas.",
    "fen": "8/8/8/5K1k/8/8/8/7R b - - 0 1",
    "flechas": [
     "h1h5"
    ],
    "marcas": [
     "g4",
     "g5",
     "g6"
    ]
   },
   {
    "tipo": "jugada",
    "titulo": "¡Te toca! Mate del pasillo",
    "texto": "Juegan las blancas. Tu rey ya cierra las salidas. Da mate con la torre.",
    "fen": "8/8/8/5K1k/8/8/8/R7 w - - 0 1",
    "sol": [
     "a1h1"
    ],
    "pista": "La torre va a la columna h."
   },
   {
    "tipo": "texto",
    "titulo": "Mate de la escalera",
    "texto": "Dos torres suben como por una escalera: una corta la fila y la otra da mate.",
    "fen": "1R4k1/R7/8/8/8/8/8/6K1 b - - 0 1",
    "flechas": [
     "a7h7",
     "b8g8"
    ]
   },
   {
    "tipo": "jugada",
    "titulo": "¡Te toca! Escalera",
    "texto": "Juegan las blancas. La torre de a7 ya corta la fila 7. Da mate con la otra.",
    "fen": "6k1/R7/8/8/8/8/8/1R4K1 w - - 0 1",
    "sol": [
     "b1b8"
    ],
    "pista": "La torre de b1 sube a b8."
   },
   {
    "tipo": "texto",
    "titulo": "Mate de la coz",
    "texto": "El caballo da el mate. El rey está encerrado por sus propias piezas.",
    "fen": "6rk/5Npp/8/8/8/8/8/6K1 b - - 0 1",
    "marcas": [
     "f7",
     "h8"
    ]
   },
   {
    "tipo": "jugada",
    "titulo": "¡Te toca! La coz",
    "texto": "Juegan las blancas. El rey negro no tiene casillas. ¡Salta con el caballo!",
    "fen": "6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1",
    "sol": [
     "g5f7"
    ],
    "pista": "El caballo salta a f7."
   },
   {
    "tipo": "texto",
    "titulo": "Mate árabe",
    "texto": "La torre da mate pegada al rey y el caballo la defiende.",
    "fen": "7k/7R/5N2/8/8/8/8/6K1 b - - 0 1",
    "marcas": [
     "h7",
     "g8"
    ]
   },
   {
    "tipo": "jugada",
    "titulo": "¡Te toca! Mate árabe",
    "texto": "Juegan las blancas. El caballo vigila h7 y g8. Da mate con la torre.",
    "fen": "7k/R7/5N2/8/8/8/8/6K1 w - - 0 1",
    "sol": [
     "a7h7"
    ],
    "pista": "La torre va a h7."
   },
   {
    "tipo": "quiz",
    "titulo": "¿Quién da el mate de la coz?",
    "texto": "Recuerda los nombres.",
    "opciones": [
     "La torre",
     "El caballo",
     "El peón"
    ],
    "correcta": 1
   }
  ]
 },
 "tacticas-1": {
  "titulo": "Medio juego — Tácticas Nivel 1",
  "fuente": "Curso de ajedrez básico para profesores (FEDA, Daniel Escobar)",
  "pasos": [
   {
    "tipo": "texto",
    "titulo": "Golpes tácticos",
    "texto": "Una táctica obliga al rival. Solo hay dos formas de obligar: dar jaque o comer una pieza.",
    "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
   },
   {
    "tipo": "texto",
    "titulo": "El doble",
    "texto": "Una pieza ataca dos piezas a la vez. El rival solo puede salvar una.",
    "fen": "r3k3/2N5/8/8/8/8/8/4K3 b - - 0 1",
    "flechas": [
     "c7e8",
     "c7a8"
    ]
   },
   {
    "tipo": "jugada",
    "titulo": "¡Te toca! Doble de caballo",
    "texto": "Juegan las blancas. Ataca al rey y a la torre a la vez.",
    "fen": "r3k3/8/8/1N6/8/8/8/4K3 w - - 0 1",
    "sol": [
     "b5c7"
    ],
    "pista": "El caballo salta a c7."
   },
   {
    "tipo": "texto",
    "titulo": "La clavada",
    "texto": "Una pieza no se puede mover porque detrás está el rey.",
    "fen": "4k3/8/2n5/1B6/8/8/8/4K3 b - - 0 1",
    "flechas": [
     "b5e8"
    ],
    "marcas": [
     "c6"
    ]
   },
   {
    "tipo": "jugada",
    "titulo": "¡Te toca! Clava el caballo",
    "texto": "Juegan las blancas. Usa el alfil para clavar el caballo contra su rey.",
    "fen": "4k3/8/2n5/8/8/8/8/4KB2 w - - 0 1",
    "sol": [
     "f1b5"
    ],
    "pista": "El alfil va a b5."
   },
   {
    "tipo": "quiz",
    "titulo": "Caballo clavado al rey",
    "texto": "¿Puede moverse el caballo clavado?",
    "opciones": [
     "Sí, cuando quiera",
     "No: dejaría a su rey en jaque",
     "Solo hacia atrás"
    ],
    "correcta": 1
   },
   {
    "tipo": "texto",
    "titulo": "Rayos X",
    "texto": "Damos jaque a través del rey. Cuando el rey se aparta, comemos la pieza de detrás.",
    "fen": "8/8/8/8/q3k2R/8/8/6K1 b - - 0 1",
    "flechas": [
     "h4e4",
     "e4a4"
    ],
    "marcas": [
     "a4"
    ]
   },
   {
    "tipo": "jugada",
    "titulo": "¡Te toca! Rayos X",
    "texto": "Juegan las blancas. Da jaque con la torre para ganar la dama de detrás.",
    "fen": "8/8/8/8/q3k3/8/8/6KR w - - 0 1",
    "sol": [
     "h1h4"
    ],
    "pista": "La torre va a h4."
   },
   {
    "tipo": "texto",
    "titulo": "Jaque a la descubierta",
    "texto": "Mueves una pieza y la de detrás da jaque. ¡La que mueves puede comer lo que quiera!",
    "fen": "4k3/1B6/8/8/8/8/8/4R1K1 b - - 0 1",
    "flechas": [
     "e1e8"
    ],
    "marcas": [
     "b7"
    ]
   },
   {
    "tipo": "jugada",
    "titulo": "¡Te toca! Descubierta",
    "texto": "Juegan las blancas. Mueve el alfil, que la torre dé jaque, y gana la dama.",
    "fen": "4k3/1q6/8/8/4B3/8/8/4R1K1 w - - 0 1",
    "sol": [
     "e4b7"
    ],
    "pista": "El alfil come la dama en b7."
   },
   {
    "tipo": "texto",
    "titulo": "Jaque doble",
    "texto": "Dos piezas dan jaque a la vez. ¡El rey está obligado a moverse!",
    "fen": "4k3/8/5N2/8/8/8/8/4R1K1 b - - 0 1",
    "flechas": [
     "f6e8",
     "e1e8"
    ]
   },
   {
    "tipo": "jugada",
    "titulo": "¡Te toca! Jaque doble",
    "texto": "Juegan las blancas. Mueve el caballo para dar jaque con él y con la torre.",
    "fen": "4k3/8/8/8/4N3/8/8/4R1K1 w - - 0 1",
    "sol": [
     "e4f6",
     "e4d6"
    ],
    "pista": "El caballo salta a f6 o a d6."
   },
   {
    "tipo": "quiz",
    "titulo": "Contra un jaque doble",
    "texto": "¿Cómo se defiende el rey?",
    "opciones": [
     "Tapando con una pieza",
     "Comiendo una de las dos",
     "Solo moviendo el rey"
    ],
    "correcta": 2
   }
  ]
 },
 "mates-en-dos-4": {
  "titulo": "Nivel 4 — Mates en 2 y 3 jugadas",
  "fuente": "Mates clásicos de Greco, Legal, Damiano y Réti",
  "pasos": [
   {
    "tipo": "texto",
    "titulo": "Pensar dos jugadas",
    "texto": "Ahora los ejercicios son más difíciles. No basta con una jugada. Tú mueves y el rival responde solo. Después te toca rematar. Truco: mira primero los jaques.",
    "fen": "3r2k1/5ppp/1q6/8/8/8/4QPPP/4R1K1 w - - 0 1"
   },
   {
    "tipo": "jugada",
    "titulo": "Pasillo con regalo",
    "texto": "Juegan las blancas. Mate en 2 jugadas. El rey negro no tiene aire. ¡Regala la dama!",
    "fen": "3r2k1/5ppp/1q6/8/8/8/4QPPP/4R1K1 w - - 0 1",
    "linea": [
     "e2e8",
     "d8e8",
     "e1e8"
    ],
    "pista": "La dama va a e8 con jaque. La torre negra se la come y tu torre da mate en e8."
   },
   {
    "tipo": "texto",
    "titulo": "La atracción",
    "texto": "A veces regalamos una pieza para llevar al rey a una casilla mala. Eso se llama atracción.",
    "fen": "5r1k/4N1pp/8/7Q/8/3R4/6PP/6K1 w - - 0 1",
    "flechas": [
     "h5h7"
    ],
    "marcas": [
     "h7"
    ]
   },
   {
    "tipo": "jugada",
    "titulo": "La dama se sacrifica",
    "texto": "Juegan las blancas. Mate en 2 jugadas. Lleva al rey negro a la columna de tu torre.",
    "fen": "5r1k/4N1pp/8/7Q/8/3R4/6PP/6K1 w - - 0 1",
    "linea": [
     "h5h7",
     "h8h7",
     "d3h3"
    ],
    "pista": "La dama come en h7 con jaque. El rey se la come y la torre da mate en h3."
   },
   {
    "tipo": "jugada",
    "titulo": "Mate de la coz en 2",
    "texto": "Juegan las blancas. Mate en 2 jugadas. Encierra al rey con sus propias piezas y remata con el caballo.",
    "fen": "5r1k/6pp/7N/8/2Q5/8/6PP/6K1 w - - 0 1",
    "linea": [
     "c4g8",
     "f8g8",
     "h6f7"
    ],
    "pista": "La dama va a g8 con jaque. La torre tiene que comerla y el caballo da mate en f7."
   },
   {
    "tipo": "quiz",
    "titulo": "¿Qué miro primero?",
    "texto": "Para encontrar un mate en 2, ¿qué jugadas miro primero?",
    "opciones": [
     "Los jaques y las capturas",
     "Los peones de la esquina",
     "Cualquier jugada, da igual"
    ],
    "correcta": 0
   },
   {
    "tipo": "texto",
    "titulo": "La jugada tranquila",
    "texto": "No siempre hay que dar jaque. A veces una jugada tranquila deja al rey sin salida.",
    "fen": "5rk1/5p1p/5Pp1/8/8/8/3Q2PP/6K1 w - - 0 1",
    "marcas": [
     "g7"
    ]
   },
   {
    "tipo": "jugada",
    "titulo": "Prepara el mate",
    "texto": "Juegan las blancas. Mate en 2 jugadas. Ojo: la primera jugada NO es jaque.",
    "fen": "5rk1/5p1p/5Pp1/8/8/8/3Q2PP/6K1 w - - 0 1",
    "linea": [
     "d2h6",
     "g8h8",
     "h6g7"
    ],
    "pista": "La dama va a h6. Las negras no pueden parar el mate en g7."
   },
   {
    "tipo": "jugada",
    "titulo": "Mate árabe en 2",
    "texto": "Juegan las blancas. Mate en 2 jugadas. La torre y el caballo trabajan juntos. La primera jugada no es jaque.",
    "fen": "r6k/pp6/5N2/8/8/8/7K/3R4 w - - 0 1",
    "linea": [
     "d1d7",
     "a8g8",
     "d7h7"
    ],
    "pista": "La torre sube a d7. Después da mate en h7, protegida por el caballo."
   },
   {
    "tipo": "jugada",
    "titulo": "El mate de Legal",
    "texto": "Las negras acaban de comerse tu dama. ¡No importa! Juegan las blancas y dan mate en 2 jugadas.",
    "fen": "rn1qkbnr/ppp2p1p/3p2p1/4N3/2B1P3/2N5/PPPP1PPP/R1BbK2R w KQkq - 0 6",
    "linea": [
     "c4f7",
     "e8e7",
     "c3d5"
    ],
    "pista": "El alfil come en f7 con jaque. El rey va a e7 y el caballo da mate en d5."
   },
   {
    "tipo": "jugada",
    "titulo": "Mate en 3: la torre abre camino",
    "texto": "Juegan las blancas. Mate en 3 jugadas. Regala la torre para que tu dama llegue a la columna h.",
    "fen": "5rk1/6p1/4p1P1/8/8/5P2/1K6/3Q3R w - - 0 1",
    "linea": [
     "h1h8",
     "g8h8",
     "d1h1",
     "h8g8",
     "h1h7"
    ],
    "pista": "Torre a h8 con jaque. Después la dama da jaque en h1 y mate en h7."
   },
   {
    "tipo": "jugada",
    "titulo": "Reto final: el mate de Réti",
    "texto": "Partida real de 1910. Juegan las blancas. Mate en 3 jugadas. Sacrifica la dama y usa el jaque doble.",
    "fen": "rnb1kb1r/pp3ppp/2p5/4q3/4n3/3Q4/PPPB1PPP/2KR1BNR w kq - 0 9",
    "linea": [
     "d3d8",
     "e8d8",
     "d2g5",
     "d8c7",
     "g5d8"
    ],
    "pista": "La dama va a d8 con jaque. Después el alfil va a g5 con jaque doble y da mate en d8."
   },
   {
    "tipo": "quiz",
    "titulo": "¿Para qué regalar la dama?",
    "texto": "En estos mates, ¿para qué regalamos la dama?",
    "opciones": [
     "Para atraer o desviar una pieza y dar mate",
     "Para tener menos piezas",
     "Para hacer tablas"
    ],
    "correcta": 0
   }
  ]
 },
 "tacticas-2": {
  "titulo": "Medio juego — Tácticas Nivel 2",
  "fuente": "Combinaciones de 2 y 3 jugadas con las tácticas del Nivel 1",
  "pasos": [
   {
    "tipo": "texto",
    "titulo": "Las combinaciones",
    "texto": "Una combinación une varias jugadas seguidas. Primero preparas y después ganas. Tú mueves y el rival responde solo. Después sigues tú.",
    "fen": "r4rk1/5ppp/8/3q4/8/3B4/5PPP/3Q1RK1 w - - 0 1"
   },
   {
    "tipo": "jugada",
    "titulo": "Descubierta con jaque",
    "texto": "Juegan las blancas. Tu alfil tapa a tu dama. Quítalo con jaque y gana la dama negra.",
    "fen": "r4rk1/5ppp/8/3q4/8/3B4/5PPP/3Q1RK1 w - - 0 1",
    "linea": [
     "d3h7",
     "g8h7",
     "d1d5"
    ],
    "pista": "El alfil come en h7 con jaque. Después tu dama se come la dama en d5."
   },
   {
    "tipo": "texto",
    "titulo": "Quitar al defensor",
    "texto": "El caballo negro defiende a su alfil. Si eliminas al defensor, el alfil se queda solo.",
    "fen": "2r3k1/5pp1/5n1p/3b2B1/8/6NP/5PP1/3R2K1 w - - 0 1",
    "flechas": [
     "f6d5"
    ],
    "marcas": [
     "d5"
    ]
   },
   {
    "tipo": "jugada",
    "titulo": "Elimina al defensor",
    "texto": "Juegan las blancas. Gana una pieza en 2 jugadas. Primero quita al caballo que defiende.",
    "fen": "2r3k1/5pp1/5n1p/3b2B1/8/6NP/5PP1/3R2K1 w - - 0 1",
    "linea": [
     "g5f6",
     "g7f6",
     "d1d5"
    ],
    "pista": "El alfil come el caballo de f6. Después la torre se come el alfil de d5."
   },
   {
    "tipo": "jugada",
    "titulo": "Ataca a la pieza clavada",
    "texto": "El caballo negro está clavado: detrás está su rey. Juegan las blancas. Atácalo con un peón y cómetelo.",
    "fen": "4k3/5p2/3p4/4n3/8/8/5PP1/4R1K1 w - - 0 1",
    "linea": [
     "f2f4",
     "f7f6",
     "f4e5"
    ],
    "pista": "El peón avanza a f4. El caballo no puede huir y el peón se lo come."
   },
   {
    "tipo": "quiz",
    "titulo": "Pieza clavada",
    "texto": "¿Por qué atacamos a una pieza clavada?",
    "opciones": [
     "Porque no puede escapar",
     "Porque es la más pequeña",
     "Porque da mala suerte"
    ],
    "correcta": 0
   },
   {
    "tipo": "jugada",
    "titulo": "Jaque y doble ataque",
    "texto": "Juegan las blancas. Busca un jaque de dama que ataque también al caballo. Después cómetelo.",
    "fen": "3qk3/pp2pppp/8/8/7n/4P2P/PP3PB1/3Q2K1 w - - 0 1",
    "linea": [
     "d1a4",
     "d8d7",
     "a4h4"
    ],
    "pista": "La dama da jaque en a4. Desde allí también mira al caballo de h4."
   },
   {
    "tipo": "texto",
    "titulo": "Atracción y doble",
    "texto": "Regalas una pieza para llevar al rey a una casilla. Allí tu caballo ataca al rey y a la dama a la vez.",
    "fen": "6k1/pp3pp1/3q4/6N1/8/8/PP6/1K5R w - - 0 1",
    "flechas": [
     "h1h8",
     "g5f7"
    ],
    "marcas": [
     "h8"
    ]
   },
   {
    "tipo": "jugada",
    "titulo": "Sacrificio y doble de caballo",
    "texto": "Juegan las blancas. Son 3 jugadas. Regala la torre, da el doble de caballo y cómete la dama.",
    "fen": "6k1/pp3pp1/3q4/6N1/8/8/PP6/1K5R w - - 0 1",
    "linea": [
     "h1h8",
     "g8h8",
     "g5f7",
     "h8g8",
     "f7d6"
    ],
    "pista": "Torre a h8 con jaque. El caballo come en f7 con jaque y después se come la dama."
   },
   {
    "tipo": "jugada",
    "titulo": "Reto final: el truco de la torre",
    "texto": "Tu peón quiere coronar pero tu torre estorba. Juegan las blancas. Son 3 jugadas. Aparta la torre y usa los rayos X.",
    "fen": "R7/P4k2/8/8/8/8/6K1/r7 w - - 0 1",
    "linea": [
     "a8h8",
     "a1a7",
     "h8h7",
     "f7e6",
     "h7a7"
    ],
    "pista": "La torre va a h8. Si las negras comen el peón, das jaque en h7 y te comes la torre de a7."
   },
   {
    "tipo": "quiz",
    "titulo": "¿Qué es una combinación?",
    "texto": "Elige la mejor respuesta.",
    "opciones": [
     "Varias jugadas seguidas que obligan al rival",
     "Mover dos piezas a la vez",
     "Cambiar todas las piezas"
    ],
    "correcta": 0
   }
  ]
 },
 "consejos-parte-2": {
  "titulo": "10 consejos para mejorar (Parte 2)",
  "fuente": "Adaptación didáctica · Lichess: Beginner: Lists, jomega · https://lichess.org/study/TRHyiL1w",
  "pasos": [
    {
      "tipo": "texto",
      "titulo": "Otros 10 consejos: Parte 2",
      "texto": "Diez ideas nuevas, numeradas del 11 al 20 dentro del aula. Adaptación de principios del estudio público de Lichess «Beginner: Lists», de jomega (reglas de Fine y cambios). No son los capítulos 11–20 del estudio de Rey Enigma. Los tableros son ejemplos didácticos propios. En los ejercicios sigue el plan indicado: la respuesta del rival es un ejemplo, no siempre una jugada forzada. Otros planes también pueden ser buenos.",
      "fen": "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
    },
    {
      "tipo": "texto",
      "titulo": "Consejo 11: No saques la dama antes de tiempo",
      "texto": "La dama puede recibir ataques de piezas pequeñas. Si ya está amenazada, ponla a salvo y continúa sacando tus piezas.",
      "fen": "r1bqkbnr/pppp1p1p/2n3p1/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 4",
      "marcas": [
        "h5",
        "f3"
      ],
      "flechas": [
        "h5f3"
      ]
    },
    {
      "tipo": "quiz",
      "titulo": "Pregunta 11",
      "texto": "¿Qué plan sigue este consejo?",
      "fen": "r1bqkbnr/pppp1p1p/2n3p1/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 4",
      "opciones": [
        "La dama puede recibir ataques de piezas pequeñas. Si ya está amenazada, ponla a salvo y continúa sacando tus piezas.",
        "Mover sin mirar la respuesta del rival.",
        "Usar siempre la misma pieza, aunque no ayude."
      ],
      "correcta": 0
    },
    {
      "tipo": "jugada",
      "titulo": "Reto 11: No saques la dama antes de tiempo",
      "texto": "Juegan las blancas. Son 2 jugadas tuyas. La dama está atacada por g6. Retírala a f3 y, tras ...Cf6, desarrolla el caballo a e2.",
      "fen": "r1bqkbnr/pppp1p1p/2n3p1/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 4",
      "linea": [
        "h5f3",
        "g8f6",
        "g1e2"
      ],
      "pista": "Primero salva la dama en f3. Después mueve el caballo de g1 a e2."
    },
    {
      "tipo": "texto",
      "titulo": "Consejo 12: Conecta tus torres",
      "texto": "Tus torres trabajan juntas cuando no quedan piezas entre ellas. Desarrolla el último alfil y aparta la dama de la primera fila.",
      "fen": "r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 2 7",
      "marcas": [
        "c1",
        "g5"
      ],
      "flechas": [
        "c1g5"
      ]
    },
    {
      "tipo": "quiz",
      "titulo": "Pregunta 12",
      "texto": "¿Qué plan sigue este consejo?",
      "fen": "r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 2 7",
      "opciones": [
        "Mover sin mirar la respuesta del rival.",
        "Tus torres trabajan juntas cuando no quedan piezas entre ellas. Desarrolla el último alfil y aparta la dama de la primera fila.",
        "Usar siempre la misma pieza, aunque no ayude."
      ],
      "correcta": 1
    },
    {
      "tipo": "jugada",
      "titulo": "Reto 12: Conecta tus torres",
      "texto": "Juegan las blancas. Son 2 jugadas tuyas. Saca el alfil a g5. Tras ...h6, coloca la dama en d2: las torres quedan conectadas.",
      "fen": "r1bq1rk1/ppp2ppp/2np1n2/2b1p3/2B1P3/2NP1N2/PPP2PPP/R1BQ1RK1 w - - 2 7",
      "linea": [
        "c1g5",
        "h7h6",
        "d1d2"
      ],
      "pista": "El alfil sale de c1 a g5; la dama deja d1 y va a d2."
    },
    {
      "tipo": "texto",
      "titulo": "Consejo 13: Usa las columnas abiertas",
      "texto": "Una columna sin peones es una carretera para tu torre. Ocúpala y busca entrar en la séptima fila, sin regalar la torre.",
      "fen": "r5k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1",
      "marcas": [
        "a1",
        "e1"
      ],
      "flechas": [
        "a1e1"
      ]
    },
    {
      "tipo": "quiz",
      "titulo": "Pregunta 13",
      "texto": "¿Qué plan sigue este consejo?",
      "fen": "r5k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1",
      "opciones": [
        "Una columna sin peones es una carretera para tu torre. Ocúpala y busca entrar en la séptima fila, sin regalar la torre.",
        "Mover sin mirar la respuesta del rival.",
        "Usar siempre la misma pieza, aunque no ayude."
      ],
      "correcta": 0
    },
    {
      "tipo": "jugada",
      "titulo": "Reto 13: Usa las columnas abiertas",
      "texto": "Juegan las blancas. Son 2 jugadas tuyas. Lleva la torre a e1. Si el rival mueve su torre a b8, entra con la tuya en e7.",
      "fen": "r5k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1",
      "linea": [
        "a1e1",
        "a8b8",
        "e1e7"
      ],
      "pista": "Primero e1; después e7. No hay peones en esa columna."
    },
    {
      "tipo": "texto",
      "titulo": "Consejo 14: Centraliza tus caballos",
      "texto": "En el centro, un caballo suele controlar más casillas. Busca una ruta segura desde la banda hacia una casilla activa.",
      "fen": "6k1/pp3pp1/8/8/8/N7/6PP/6K1 w - - 0 1",
      "marcas": [
        "a3",
        "c4"
      ],
      "flechas": [
        "a3c4"
      ]
    },
    {
      "tipo": "quiz",
      "titulo": "Pregunta 14",
      "texto": "¿Qué plan sigue este consejo?",
      "fen": "6k1/pp3pp1/8/8/8/N7/6PP/6K1 w - - 0 1",
      "opciones": [
        "Mover sin mirar la respuesta del rival.",
        "En el centro, un caballo suele controlar más casillas. Busca una ruta segura desde la banda hacia una casilla activa.",
        "Usar siempre la misma pieza, aunque no ayude."
      ],
      "correcta": 1
    },
    {
      "tipo": "jugada",
      "titulo": "Reto 14: Centraliza tus caballos",
      "texto": "Juegan las blancas. Son 2 jugadas tuyas. Lleva el caballo de a3 a c4. Tras ...Rh7, centralízalo en e5.",
      "fen": "6k1/pp3pp1/8/8/8/N7/6PP/6K1 w - - 0 1",
      "linea": [
        "a3c4",
        "g8h7",
        "c4e5"
      ],
      "pista": "El caballo salta a c4 y después a e5."
    },
    {
      "tipo": "texto",
      "titulo": "Consejo 15: Cuida los peones de tu enroque",
      "texto": "Los peones que rodean a tu rey son su escudo. No los avances sin necesidad: puedes mejorar tus piezas sin romper esa protección.",
      "fen": "r5k1/1p3ppp/8/8/8/2N5/5PPP/2B2RK1 w - - 0 1",
      "marcas": [
        "c1",
        "g5"
      ],
      "flechas": [
        "c1g5"
      ]
    },
    {
      "tipo": "quiz",
      "titulo": "Pregunta 15",
      "texto": "¿Qué plan sigue este consejo?",
      "fen": "r5k1/1p3ppp/8/8/8/2N5/5PPP/2B2RK1 w - - 0 1",
      "opciones": [
        "Los peones que rodean a tu rey son su escudo. No los avances sin necesidad: puedes mejorar tus piezas sin romper esa protección.",
        "Mover sin mirar la respuesta del rival.",
        "Usar siempre la misma pieza, aunque no ayude."
      ],
      "correcta": 0
    },
    {
      "tipo": "jugada",
      "titulo": "Reto 15: Cuida los peones de tu enroque",
      "texto": "Juegan las blancas. Son 2 jugadas tuyas. Desarrolla el alfil a g5. Tras ...Ta7, activa la torre en e1 sin mover los peones de f2, g2 y h2.",
      "fen": "r5k1/1p3ppp/8/8/8/2N5/5PPP/2B2RK1 w - - 0 1",
      "linea": [
        "c1g5",
        "a8a7",
        "f1e1"
      ],
      "pista": "Saca el alfil a g5 y lleva la torre a e1. El escudo de peones se queda quieto."
    },
    {
      "tipo": "texto",
      "titulo": "Consejo 16: Libera tus alfiles",
      "texto": "Un alfil necesita diagonales libres. Los peones de su mismo color pueden estorbarle: abre una salida y dale una casilla activa.",
      "fen": "r5k1/5ppp/8/8/8/8/1P1PPP2/2B3K1 w - - 0 1",
      "marcas": [
        "d2",
        "d4"
      ],
      "flechas": [
        "d2d4"
      ]
    },
    {
      "tipo": "quiz",
      "titulo": "Pregunta 16",
      "texto": "¿Qué plan sigue este consejo?",
      "fen": "r5k1/5ppp/8/8/8/8/1P1PPP2/2B3K1 w - - 0 1",
      "opciones": [
        "Mover sin mirar la respuesta del rival.",
        "Un alfil necesita diagonales libres. Los peones de su mismo color pueden estorbarle: abre una salida y dale una casilla activa.",
        "Usar siempre la misma pieza, aunque no ayude."
      ],
      "correcta": 1
    },
    {
      "tipo": "jugada",
      "titulo": "Reto 16: Libera tus alfiles",
      "texto": "Juegan las blancas. Son 2 jugadas tuyas. Abre la diagonal con d4. Tras ...Tb8, desarrolla el alfil en f4.",
      "fen": "r5k1/5ppp/8/8/8/8/1P1PPP2/2B3K1 w - - 0 1",
      "linea": [
        "d2d4",
        "a8b8",
        "c1f4"
      ],
      "pista": "El peón deja d2. El alfil puede pasar por d2 y e3 hasta f4."
    },
    {
      "tipo": "texto",
      "titulo": "Consejo 17: Prepara el ataque con más piezas",
      "texto": "Una pieza sola rara vez gana una batalla. Antes de sacrificar, termina el desarrollo y comprueba qué piezas pueden ayudar.",
      "fen": "3qr1k1/ppp2ppp/1bnp4/4p3/2B1P3/3P4/PPP2PPP/RN1Q1RK1 w - - 0 1",
      "marcas": [
        "b1",
        "c3"
      ],
      "flechas": [
        "b1c3"
      ]
    },
    {
      "tipo": "quiz",
      "titulo": "Pregunta 17",
      "texto": "¿Qué plan sigue este consejo?",
      "fen": "3qr1k1/ppp2ppp/1bnp4/4p3/2B1P3/3P4/PPP2PPP/RN1Q1RK1 w - - 0 1",
      "opciones": [
        "Una pieza sola rara vez gana una batalla. Antes de sacrificar, termina el desarrollo y comprueba qué piezas pueden ayudar.",
        "Mover sin mirar la respuesta del rival.",
        "Usar siempre la misma pieza, aunque no ayude."
      ],
      "correcta": 0
    },
    {
      "tipo": "jugada",
      "titulo": "Reto 17: Prepara el ataque con más piezas",
      "texto": "Juegan las blancas. Son 2 jugadas tuyas. No te precipites sobre f7. Desarrolla el caballo a c3 y, tras ...h6, lleva la torre a e1.",
      "fen": "3qr1k1/ppp2ppp/1bnp4/4p3/2B1P3/3P4/PPP2PPP/RN1Q1RK1 w - - 0 1",
      "linea": [
        "b1c3",
        "h7h6",
        "f1e1"
      ],
      "pista": "Primero sale el caballo de b1. Después la torre de f1 ocupa e1."
    },
    {
      "tipo": "texto",
      "titulo": "Consejo 18: Aprovecha una pieza clavada",
      "texto": "Una pieza clavada al rey no puede moverse si lo deja en jaque. Acércale un atacante y calcula la respuesta antes de capturar.",
      "fen": "4k3/2p1n3/8/3P4/8/8/6K1/4R3 w - - 0 1",
      "marcas": [
        "d5",
        "d6"
      ],
      "flechas": [
        "d5d6"
      ]
    },
    {
      "tipo": "quiz",
      "titulo": "Pregunta 18",
      "texto": "¿Qué plan sigue este consejo?",
      "fen": "4k3/2p1n3/8/3P4/8/8/6K1/4R3 w - - 0 1",
      "opciones": [
        "Mover sin mirar la respuesta del rival.",
        "Una pieza clavada al rey no puede moverse si lo deja en jaque. Acércale un atacante y calcula la respuesta antes de capturar.",
        "Usar siempre la misma pieza, aunque no ayude."
      ],
      "correcta": 1
    },
    {
      "tipo": "jugada",
      "titulo": "Reto 18: Aprovecha una pieza clavada",
      "texto": "Juegan las blancas. Son 2 jugadas tuyas. El caballo de e7 está clavado por tu torre. Avanza d6 y, si el rival juega ...c6, captura el caballo.",
      "fen": "4k3/2p1n3/8/3P4/8/8/6K1/4R3 w - - 0 1",
      "linea": [
        "d5d6",
        "c7c6",
        "d6e7"
      ],
      "pista": "El peón va a d6 y después captura en e7. El caballo no puede escapar de la columna del rey."
    },
    {
      "tipo": "texto",
      "titulo": "Consejo 19: Activa tu rey en el final",
      "texto": "Con pocas piezas, el rey también ayuda a ganar. Acércalo al centro y a tus peones, sin pisar casillas atacadas.",
      "fen": "8/5k2/4p3/8/4P3/8/5K2/8 w - - 0 1",
      "marcas": [
        "f2",
        "f3"
      ],
      "flechas": [
        "f2f3"
      ]
    },
    {
      "tipo": "quiz",
      "titulo": "Pregunta 19",
      "texto": "¿Qué plan sigue este consejo?",
      "fen": "8/5k2/4p3/8/4P3/8/5K2/8 w - - 0 1",
      "opciones": [
        "Con pocas piezas, el rey también ayuda a ganar. Acércalo al centro y a tus peones, sin pisar casillas atacadas.",
        "Mover sin mirar la respuesta del rival.",
        "Usar siempre la misma pieza, aunque no ayude."
      ],
      "correcta": 0
    },
    {
      "tipo": "jugada",
      "titulo": "Reto 19: Activa tu rey en el final",
      "texto": "Juegan las blancas. Son 2 jugadas tuyas. Acerca tu rey a f3. Tras ...Rg6, avanza a f4 para apoyar al peón de e4.",
      "fen": "8/5k2/4p3/8/4P3/8/5K2/8 w - - 0 1",
      "linea": [
        "f2f3",
        "f7g6",
        "f3f4"
      ],
      "pista": "El rey hace una ruta corta: f2, f3 y f4."
    },
    {
      "tipo": "texto",
      "titulo": "Consejo 20: Empuja los peones pasados",
      "texto": "Un peón pasado no tiene peones enemigos que lo frenen delante o en las columnas vecinas. Si está seguro, avanza hacia la coronación.",
      "fen": "8/k7/4P1K1/8/8/8/8/8 w - - 0 1",
      "marcas": [
        "e6",
        "e7"
      ],
      "flechas": [
        "e6e7"
      ]
    },
    {
      "tipo": "quiz",
      "titulo": "Pregunta 20",
      "texto": "¿Qué plan sigue este consejo?",
      "fen": "8/k7/4P1K1/8/8/8/8/8 w - - 0 1",
      "opciones": [
        "Mover sin mirar la respuesta del rival.",
        "Un peón pasado no tiene peones enemigos que lo frenen delante o en las columnas vecinas. Si está seguro, avanza hacia la coronación.",
        "Usar siempre la misma pieza, aunque no ayude."
      ],
      "correcta": 1
    },
    {
      "tipo": "jugada",
      "titulo": "Reto 20: Empuja los peones pasados",
      "texto": "Juegan las blancas. Son 2 jugadas tuyas. El rey negro está lejos. Avanza a e7 y, tras ...Rb7, corona en e8.",
      "fen": "8/k7/4P1K1/8/8/8/8/8 w - - 0 1",
      "linea": [
        "e6e7",
        "a7b7",
        "e7e8q"
      ],
      "pista": "Tu peón hace e6-e7-e8 y se convierte en dama."
    }
  ]
}
};

/** Corrige solo el título original equivocado; conserva los nombres escritos por el profesor. */
export function corregirTituloConsejos(titulo: string): string {
  return titulo === "Nivel 1 — 100 consejos para mejorar"
    ? "Nivel 1 — 10 consejos para mejorar (Parte 1)"
    : titulo;
}

export function corregirConsejosGuardados(ficha: FichaInteractiva): FichaInteractiva {
  return {
    ...ficha,
    titulo: corregirTituloConsejos(ficha.titulo),
    pasos: ficha.pasos.map((paso) => paso.titulo === "100 consejos para mejorar"
      ? { ...paso, titulo: "10 consejos para mejorar (Parte 1)" }
      : paso),
  };
}
