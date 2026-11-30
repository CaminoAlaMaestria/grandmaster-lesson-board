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
  pista?: string | undefined;
};
export type FichaInteractiva = { titulo: string; fuente: string; pasos: Paso[] };

export const FICHAS: Record<string, FichaInteractiva> = {
 "consejos-rey-enigma": {
  "titulo": "Nivel 1 — 100 consejos para mejorar",
  "fuente": "Estudio de Lichess de Rey Enigma",
  "pasos": [
   {
    "tipo": "texto",
    "titulo": "100 consejos para mejorar",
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
 }
};
