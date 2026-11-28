/* ============================================================
   
  
   ============================================================ */

/* 1) DATOS BÁSICOS ------------------------------------------ */
const NOMBRE = "Delfina";
const FIRMA  = "milo";                       // firma al final de la carta

// Formato: AÑO-MES-DÍA T HORA:MIN:SEG -03:00 (-03:00 = hora de Argentina)
const INICIO = "2026-04-05T11:00:00-03:00";

/* 2) TEXTOS SUELTOS DE LA PÁGINA ----------------------------- */
const TEXTOS = {
  portadaChica:  "feliz cumpleaños",
  portadaSub:    "hice esto para vos, porteña ",
  contadorTitulo:"Tiempo juntos",
  contadorSub:   "y seguimos sumando",
  cartaTitulo:   "Una carta para vos (nunca hice una carta)",
  final:         "Te amo pu",
  finalSub:      "feliz cumple, te amo mucho"
};

/* 3) FOTOS Y FRASES (van en este orden, de arriba hacia abajo)
   Cada línea: [ nº de foto, enfoque, lado del texto, frase ]
   - nº de foto : archivo en la carpeta fotos/ (9 = fotos/09.jpg)
   - enfoque    : "X% Y%" qué parte de la foto se prioriza al recortar
                  (si una cara queda cortada, probá cambiar estos números)
   - lado       : "l" = texto a la izquierda, "r" = a la derecha
   - frase      : el texto que aparece sobre la foto
   - (opcional) un 5º valor "shot" = foto de captura de pantalla enmarcada */
const FOTOS = [
  [9,  "50% 35%", "l", "Por mas momentos juntos"],
  [6,  "50% 45%", "r", "Siempre felices"],
  [11, "50% 40%", "l", ""],
  [8,  "52% 40%", "r", "Hasta ir al súper es buen plan si vas vos."],
  [10, "60% 40%", "l", "Otro piquito más para la colección."],
  [7,  "50% 45%", "r", ""],
  [1,  "55% 48%", "l", "Mate, termo y vos. Pocas cosas me gustan tanto."],
  [5,  "50% 42%", "r", ""],
  [3,  "50% 30%", "l", "Alérgica al baño como los gatos, pero para lavarse los dientes me acompañás."],
  [12, "65% 45%", "r", "Me afanaste el buzo. Quedátelo, te queda mejor."],
  [2,  "52% 40%", "l", "Mate y vos. Plan favorito."],
  [4,  "50% 50%", "r", ""],
  [17, "50% 40%", "l", ""],
  [15, "45% 35%", "r", ""],
  [16, "45% 30%", "l", "Pegote oficial. No me despego más."],
  [18, "50% 42%", "r", "Si hay espejo, hay foto."],
  [14, "50% 28%", "l", "Otro espejo, otra foto."],
  [13, "50% 50%", "l", "Hasta un fondo de pantalla te hice", "shot"]
];

/* 4) LA CARTA (un texto entre comillas por párrafo) ---------- */
const CARTA = [
  ":",
  "Sinceramente no tengo la mas palida idea de como hacer una carta, pero te quiero decir que gracias por los momentos que pasamos juntos y todas las boludeces que hacemos",
  "aunque no te lo diga mucho pero quiero que sepas que siempre te amo, ya sabes que no soy muy cariñoso pero te demuestro mi amor de otras formas",
  "no quiero que te olvides de que te amo mucho y que me gusta pasar tiempo con vos, Te amo"

];
