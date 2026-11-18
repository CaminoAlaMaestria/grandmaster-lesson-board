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
 }
};
