/* =====================================================================
   js/weeks/s1.js — Semana 1: Saludos, cortesía y números (50 únicos)
   Distribución: 10 en N1, 10 en N2, 10 en N3, 10 en N4, 10 en N5
   ===================================================================== */

export const S1_ITEMS = [
  // =====================================================================
  // S1 · N1 (10 ejercicios: Vocabulario clave y oído directo)
  // =====================================================================
  {
    id: "S1_N1_1", week: "S1", subLevel: "N1", level: "N1", topic: "saludos", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Llegas a cenar con tus amigos a las 8:30 PM. ¿Cómo saludas al entrar?",
    speak: "Buonasera raga!", phonetic: "buo-na-SE-ra RA-ga",
    glossary: { buonasera: "buenas tardes/noches (desde las 6 PM)", raga: "chavos / banda" },
    options: ["Buonasera raga!", "Buongiorno raga!", "Arrivederci!", "Buonanotte!"],
    optionNotes: [
      "¡Exacto! A partir de las 5-6 PM en Italia se saluda con 'Buonasera'.",
      "'Buongiorno' solo se usa en la mañana y hasta media tarde.",
      "'Arrivederci' es despedida formal, no saludo de llegada.",
      "'Buonanotte' solo se dice cuando ya te vas a dormir."
    ],
    answer: 0, note: "Después de las 6 PM siempre 'Buonasera'."
  },
  {
    id: "S1_N1_2", week: "S1", subLevel: "N1", level: "N1", topic: "cortesia", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "Le dices 'Grazie mille!' al mesero y te contesta 'Figurati!'. ¿Qué significa?",
    speak: "Figurati!", phonetic: "fi-GU-ra-ti",
    glossary: { "grazie mille": "mil gracias", figurati: "de nada / ni lo menciones" },
    options: ["De nada / ni lo menciones", "Fíjate bien", "Son mil euros", "Disculpa"],
    optionNotes: [
      "¡Correcto! 'Figurati!' es la forma coloquial y amable de decir 'de nada / cómo crees'.",
      "Falso amigo: no significa 'fíjate'.",
      "Incorrecto: no habla de dinero.",
      "Incorrecto: disculpa es 'scusa'."
    ],
    answer: 0, note: "'Figurati!' = de nada / cómo crees."
  },
  {
    id: "S1_N1_3", week: "S1", subLevel: "N1", level: "N1", topic: "numeros", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "El bartender te dice: 'Sono quindici euro'. ¿Cuánto debes pagar?",
    speak: "Sono quindici euro", phonetic: "SO-no KUIN-di-chi EU-ro",
    glossary: { sono: "son", quindici: "15" },
    options: ["15 euros", "50 euros", "5 euros", "14 euros"],
    optionNotes: [
      "¡Bien! 'Quindici' = 15.",
      "50 se dice 'cinquanta'.",
      "5 se dice 'cinque'.",
      "14 se dice 'quattordici'."
    ],
    answer: 0, note: "15 = quindici, 50 = cinquanta."
  },
  {
    id: "S1_N1_4", week: "S1", subLevel: "N1", level: "N1", topic: "cortesia", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Terminaron de cenar y quieres pedir la cuenta al mesero:",
    speak: "Il conto, per favore", phonetic: "il KON-to, per fa-VO-re",
    glossary: { "il conto": "la cuenta", "per favore": "por favor" },
    options: ["Il conto, per favore", "Il prezzo, grazie", "Il denaro, prego", "Quanto sei?"],
    optionNotes: [
      "¡Perfecto! 'Il conto' es la cuenta del bar o restaurante.",
      "'Il prezzo' es el precio de un artículo.",
      "'Denaro' es dinero en general, no la cuenta.",
      "Incorrecto: eso significa '¿cuánto eres?'."
    ],
    answer: 0, note: "'Il conto, per favore' = la cuenta, por favor."
  },
  {
    id: "S1_N1_5", week: "S1", subLevel: "N1", level: "N1", topic: "saludos", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "Tu amigo te escribe: 'Ci vediamo stasera!'. ¿Cuándo se van a ver?",
    speak: "Ci vediamo stasera!", phonetic: "chi ve-DIA-mo sta-SE-ra",
    glossary: { "ci vediamo": "nos vemos", stasera: "esta noche" },
    options: ["Esta noche", "Mañana en la mañana", "Ayer por la tarde", "El próximo fin de semana"],
    optionNotes: [
      "¡Exacto! 'Stasera' = esta noche.",
      "Mañana es 'domani'.",
      "Ayer es 'ieri'.",
      "Incorrecto: se refiere a hoy por la noche."
    ],
    answer: 0, note: "'Stasera' = questa sera (esta noche)."
  },
  {
    id: "S1_N1_6", week: "S1", subLevel: "N1", level: "N1", topic: "saludos", type: "mcq", skill: "produccion", modes: ["normal", "cancha"],
    prompt: "Te despides de tus amigos después del partido porque se ven mañana:",
    speak: "A domani, raga!", phonetic: "a do-MA-ni, RA-ga",
    glossary: { domani: "mañana", "a dopo": "nos vemos al rato" },
    options: ["A domani!", "Buonanotte!", "Benvenuto!", "Salute!"],
    optionNotes: [
      "¡Eso! 'A domani!' = hasta mañana.",
      "'Buonanotte' es solo antes de irse a dormir.",
      "'Benvenuto' significa bienvenido.",
      "'Salute' se dice al brindar o cuando alguien estornuda."
    ],
    answer: 0, note: "'A domani' = hasta mañana; 'A dopo' = hasta luego."
  },
  {
    id: "S1_N1_7", week: "S1", subLevel: "N1", level: "N1", topic: "cortesia", type: "mcq", skill: "produccion", modes: ["normal", "cancha"],
    prompt: "Chocas sin querer con alguien en el pasillo del bar. Te disculpas rápido:",
    speak: "Scusa, colpa mia!", phonetic: "SKU-za, KOL-pa MI-a",
    glossary: { scusa: "perdón / disculpa", "colpa mia": "culpa mía" },
    options: ["Scusa!", "Prego!", "Bene!", "Anche!"],
    optionNotes: [
      "¡Correcto! 'Scusa!' entre jóvenes o amigos ('Mi scusi' con personas mayores).",
      "'Prego' significa de nada / adelante.",
      "'Bene' significa bien.",
      "'Anche' significa también."
    ],
    answer: 0, note: "'Scusa' (informal) / 'Mi scusi' (formal)."
  },
  {
    id: "S1_N1_8", week: "S1", subLevel: "N1", level: "N1", topic: "numeros", type: "mcq", skill: "comprension", modes: ["normal", "cancha"],
    prompt: "La renta de la cancha cuesta 'quaranta euro' en total. ¿Cuánto es?",
    speak: "Costa quaranta euro", phonetic: "KOS-ta kua-RAN-ta EU-ro",
    glossary: { costa: "cuesta", quaranta: "40" },
    options: ["40 euros", "14 euros", "4 euros", "50 euros"],
    optionNotes: [
      "¡Bien! 'Quaranta' = 40.",
      "14 se dice 'quattordici'.",
      "4 se dice 'quattro'.",
      "50 se dice 'cinquanta'."
    ],
    answer: 0, note: "40 = quaranta, 14 = quattordici."
  },
  {
    id: "S1_N1_9", week: "S1", subLevel: "N1", level: "N1", topic: "saludos", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "Entras a una cafetería a las 9:00 AM y te reciben con 'Buongiorno, dimmi tutto!'. ¿Qué dicen?",
    speak: "Buongiorno, dimmi tutto!", phonetic: "buon-YOR-no, DIM-mi TUT-to",
    glossary: { dimmi: "dime", tutto: "todo" },
    options: ["Buenos días, dime qué se te ofrece", "Buenas noches, ya cerramos", "Hasta luego, gracias", "Disculpa, no hay mesa"],
    optionNotes: [
      "¡Exacto! 'Dimmi tutto' es la forma súper natural del barista para decir '¿qué te sirvo?'.",
      "Buenas noches es 'buonasera'.",
      "Hasta luego es 'a dopo / arrivederci'.",
      "No habla de mesas."
    ],
    answer: 0, note: "'Dimmi tutto!' = dime qué necesitas."
  },
  {
    id: "S1_N1_10", week: "S1", subLevel: "N1", level: "N1", topic: "numeros", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "En la entrada del club te dicen: 'Sono venticinque euro con un drink'. ¿Cuánto es?",
    speak: "Sono venticinque euro", phonetic: "ven-ti-CHIN-kue EU-ro",
    glossary: { venti: "20", cinque: "5" },
    options: ["25 euros", "20 euros", "35 euros", "15 euros"],
    optionNotes: [
      "¡Correcto! 'Venti' (20) + 'cinque' (5) = 25.",
      "20 solo es 'venti'.",
      "35 es 'trentacinque'.",
      "15 es 'quindici'."
    ],
    answer: 0, note: "En italiano los números compuestos se pegan: venticinque."
  },

  // =====================================================================
  // S1 · N2 (10 ejercicios: Contexto social y respuestas naturales)
  // =====================================================================
  {
    id: "S1_N2_1", week: "S1", subLevel: "N2", level: "N2", topic: "saludos", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "Un amigo te saluda: 'Ciao bello, come va?'. ¿Cuál es la respuesta más natural?",
    speak: "Tutto a posto, tu?", phonetic: "TUT-to a POS-to, TU?",
    glossary: { "come va": "¿cómo va?", "tutto a posto": "todo en orden / todo bien" },
    options: ["Tutto a posto, tu?", "Buonanotte, grazie", "Il conto, per favore", "Quaranta euro"],
    optionNotes: [
      "¡Eso! 'Tutto a posto' (todo en orden) suena 100% italiano.",
      "No te estás despidiendo para dormir.",
      "No estás pidiendo la cuenta.",
      "No te preguntaron el precio."
    ],
    answer: 0, note: "'Tutto a posto!' = todo al cien / todo en orden."
  },
  {
    id: "S1_N2_2", week: "S1", subLevel: "N2", level: "N2", topic: "cortesia", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "El mesero llega con platos calientes y dice: 'Permesso!'. ¿Qué te está pidiendo?",
    speak: "Permesso, ragazzi!", phonetic: "per-MES-so, ra-GAT-tsi",
    glossary: { permesso: "con permiso / paso" },
    options: ["Con permiso / pide paso para pasar", "Te pide tu identificación", "Te pregunta si tienes permiso de conducir", "Te dice que ya te vayas"],
    optionNotes: [
      "¡Exacto! 'Permesso!' = con permiso (al pasar entre gente o entrar a un lugar).",
      "Identificación es 'documento'.",
      "Licencia es 'patente'.",
      "Incorrecto: solo pide paso."
    ],
    answer: 0, note: "'Permesso!' = con permiso (al pasar)."
  },
  {
    id: "S1_N2_3", week: "S1", subLevel: "N2", level: "N2", topic: "numeros", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Son 3 amigos en la barra y pides tres cervezas:",
    speak: "Tre birre, per favore", phonetic: "TRE BIR-re, per fa-VO-re",
    glossary: { tre: "3", birre: "cervezas" },
    options: ["Tre birre, per favore", "Tredici birre, grazie", "Trenta birre, prego", "Due birre, scusa"],
    optionNotes: [
      "¡Bien! 'Tre' = 3.",
      "'Tredici' son 13 cervezas.",
      "'Trenta' son 30 cervezas.",
      "'Due' son 2 cervezas."
    ],
    answer: 0, note: "3 = tre, 13 = tredici, 30 = trenta."
  },
  {
    id: "S1_N2_4", week: "S1", subLevel: "N2", level: "N2", topic: "cortesia", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "Al entrar a la tienda el vendedor te dice: 'Prego, dimmi!'. Aquí 'Prego' significa:",
    speak: "Prego, dimmi!", phonetic: "PRE-go, DIM-mi",
    glossary: { prego: "adelante / dígame / de nada" },
    options: ["Adelante / dime qué buscas", "Por favor", "Perdón", "Hasta mañana"],
    optionNotes: [
      "¡Correcto! 'Prego' sirve para 'de nada' y también para 'adelante / en qué te ayudo'.",
      "Falso amigo: 'por favor' se dice 'per favore', no 'prego'.",
      "Perdón es 'scusa'.",
      "Hasta mañana es 'a domani'."
    ],
    answer: 0, note: "Ojo: 'Prego' NO es 'por favor'; es 'de nada' o 'adelante'."
  },
  {
    id: "S1_N2_5", week: "S1", subLevel: "N2", level: "N2", topic: "saludos", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Te vas del bar a las 6 PM pero vas a ver a tus amigos más tarde en la fiesta. ¿Qué dices?",
    speak: "A dopo, raga!", phonetic: "a DO-po, RA-ga",
    glossary: { dopo: "después / al rato" },
    options: ["A dopo!", "A domani!", "Buongiorno!", "Benvenuti!"],
    optionNotes: [
      "¡Exacto! 'A dopo!' = nos vemos al rato / más tarde.",
      "'A domani' es hasta mañana.",
      "'Buongiorno' es buenos días.",
      "'Benvenuti' es bienvenidos."
    ],
    answer: 0, note: "'A dopo!' = nos vemos al rato."
  },
  {
    id: "S1_N2_6", week: "S1", subLevel: "N2", level: "N2", topic: "numeros", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "El taxista dice: 'Sono diciotto euro'. ¿Cuánto marca el taxímetro?",
    speak: "Sono diciotto euro", phonetic: "SO-no di-CHOT-to EU-ro",
    glossary: { diciotto: "18" },
    options: ["18 euros", "8 euros", "80 euros", "17 euros"],
    optionNotes: [
      "¡Bien! 'Diciotto' = 18.",
      "8 es 'otto'.",
      "80 es 'ottanta'.",
      "17 es 'diciassette'."
    ],
    answer: 0, note: "17 = diciassette, 18 = diciotto, 19 = diciannove."
  },
  {
    id: "S1_N2_7", week: "S1", subLevel: "N2", level: "N2", topic: "cortesia", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Te sirven una pizza recién salida del horno y el mesero dice 'Buon appetito!'. ¿Qué respondes?",
    speak: "Grazie, altrettanto!", phonetic: "GRAT-tsie, al-tret-TAN-to",
    glossary: { altrettanto: "igualmente" },
    options: ["Grazie, altrettanto!", "Figurati!", "Permesso!", "A domani!"],
    optionNotes: [
      "¡Perfecto! 'Altrettanto!' = igualmente (sirve para buen provecho, buen fin de semana, etc.).",
      "'Figurati' se dice cuando te dan las gracias a ti.",
      "'Permesso' es para pedir paso.",
      "'A domani' es hasta mañana."
    ],
    answer: 0, note: "'Altrettanto!' = igualmente."
  },
  {
    id: "S1_N2_8", week: "S1", subLevel: "N2", level: "N2", topic: "numeros", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "Preguntas cuánto cuesta la entrada y responden: 'Niente, è gratis!'. ¿Cuánto pagas?",
    speak: "Niente, è gratis!", phonetic: "NIEN-te, è GRA-tis",
    glossary: { niente: "nada", gratis: "gratis" },
    options: ["0 euros (es gratis)", "9 euros", "90 euros", "19 euros"],
    optionNotes: [
      "¡Exacto! 'Niente' = nada.",
      "9 se dice 'nove'.",
      "90 se dice 'novanta'.",
      "19 se dice 'diciannove'."
    ],
    answer: 0, note: "'Niente' = nada."
  },
  {
    id: "S1_N2_9", week: "S1", subLevel: "N2", level: "N2", topic: "saludos", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "Te presentan al amigo de tu compañero: 'Piacere, Marco!'. ¿Qué significa 'Piacere'?",
    speak: "Piacere, sono Max!", phonetic: "pia-CHE-re, SO-no MAX",
    glossary: { piacere: "mucho gusto" },
    options: ["Mucho gusto", "Por favor", "Con permiso", "Buena suerte"],
    optionNotes: [
      "¡Bien! 'Piacere' (o 'Piacere mio') = mucho gusto.",
      "Por favor es 'per favore'.",
      "Con permiso es 'permesso'.",
      "Buena suerte es 'in bocca al lupo'."
    ],
    answer: 0, note: "'Piacere, sono [tu nombre]' = mucho gusto, soy..."
  },
  {
    id: "S1_N2_10", week: "S1", subLevel: "N2", level: "N2", topic: "numeros", type: "mcq", skill: "produccion", modes: ["normal", "cancha"],
    prompt: "Son 10 jugadores para armar dos equipos de 5 ('cinco contra cinco'):",
    speak: "Cinque contro cinque", phonetic: "CHIN-kue KON-tro CHIN-kue",
    glossary: { cinque: "5", contro: "contra" },
    options: ["Cinque contro cinque", "Quindici contro quindici", "Cinquanta contro cinquanta", "Sette contro sette"],
    optionNotes: [
      "¡Eso! 'Cinque' = 5.",
      "'Quindici' = 15.",
      "'Cinquanta' = 50.",
      "'Sette' = 7."
    ],
    answer: 0, note: "5 = cinque, 15 = quindici, 50 = cinquanta."
  },

  // =====================================================================
  // S1 · N3 (10 ejercicios: Oído, pronunciación y diferencias clave)
  // =====================================================================
  {
    id: "S1_N3_1", week: "S1", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👂 Escucha el audio y elige la frase exacta que acaban de decir:",
    speak: "Ci vediamo stasera!", phonetic: "chi ve-DIA-mo sta-SE-ra",
    glossary: { "ci vediamo": "nos vemos", stasera: "esta noche" },
    options: ["Ci vediamo stasera!", "Ci vediamo domani!", "Buonasera a tutti!", "Grazie mille, figurati!"],
    optionNotes: [
      "¡Buen oído! Dijeron 'Ci vediamo stasera!' (nos vemos esta noche).",
      "No dijo 'domani' (mañana).",
      "No dijo 'Buonasera a tutti'.",
      "Esa es otra frase distinta."
    ],
    answer: 0, note: "'Ci' suena como 'chi'."
  },
  {
    id: "S1_N3_2", week: "S1", subLevel: "N3", level: "N3", topic: "numeros", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "En la caja te cobran 50 euros (no 15). ¿Cuál palabra escuchas?",
    speak: "Sono cinquanta euro", phonetic: "SO-no chin-KUAN-ta EU-ro",
    glossary: { cinquanta: "50", quindici: "15" },
    options: ["Cinquanta", "Quindici", "Cinque", "Quaranta"],
    optionNotes: [
      "¡Exacto! Todas las decenas terminan en '-anta' (quaranta, cinquanta, sessanta).",
      "'Quindici' es 15.",
      "'Cinque' es 5.",
      "'Quaranta' es 40."
    ],
    answer: 0, note: "Truco: decenas terminan en '-anta' (40 quaranta, 50 cinquanta)."
  },
  {
    id: "S1_N3_3", week: "S1", subLevel: "N3", level: "N3", topic: "cortesia", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Quieres hablarle de usted a una señora mayor para pedirle disculpas. ¿Qué usas?",
    speak: "Mi scusi tanto!", phonetic: "mi SKU-zi TAN-to",
    glossary: { "mi scusi": "discúlpeme (formal)", tanto: "mucho" },
    options: ["Mi scusi", "Scusa raga", "Ciao bella", "Figurati"],
    optionNotes: [
      "¡Correcto! 'Mi scusi' es la forma respetuosa de usted.",
      "'Scusa' es de tú (informal).",
      "'Ciao bella' es muy informal entre amigos.",
      "'Figurati' significa de nada."
    ],
    answer: 0, note: "Tú = 'Scusa' · Usted = 'Mi scusi'."
  },
  {
    id: "S1_N3_4", week: "S1", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👂 Escucha el audio y selecciona la frase que suena:",
    speak: "Il conto, per favore", phonetic: "il KON-to, per fa-VO-re",
    glossary: { conto: "cuenta" },
    options: ["Il conto, per favore", "Tutto a posto, grazie", "A domani, ciao!", "Sono quindici euro"],
    optionNotes: [
      "¡Exacto! Pedía la cuenta ('Il conto, per favore').",
      "No dijo 'tutto a posto'.",
      "No era una despedida.",
      "No dijo ningún número."
    ],
    answer: 0, note: "La 'o' final siempre suena clara."
  },
  {
    id: "S1_N3_5", week: "S1", subLevel: "N3", level: "N3", topic: "numeros", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "Diferencia clave: 'sedici' vs 'sessanta'. ¿Qué números son en orden?",
    speak: "Sedici e sessanta", phonetic: "SE-di-chi e ses-SAN-ta",
    glossary: { sedici: "16", sessanta: "60" },
    options: ["16 y 60", "60 y 16", "6 y 16", "7 y 70"],
    optionNotes: [
      "¡Bien! 'Sedici' = 16, 'sessanta' = 60.",
      "Están al revés.",
      "6 es 'sei'.",
      "7 es 'sette' y 70 es 'settanta'."
    ],
    answer: 0, note: "16 = sedici, 60 = sessanta."
  },
  {
    id: "S1_N3_6", week: "S1", subLevel: "N3", level: "N3", topic: "cortesia", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "¿Cómo dices 'Muchísimas gracias' con énfasis natural en Italia?",
    speak: "Grazie mille davvero!", phonetic: "GRAT-tsie MIL-le dav-VE-ro",
    glossary: { davvero: "de verdad / en serio" },
    options: ["Grazie mille!", "Prego mille!", "Scusa mille!", "Ciao mille!"],
    optionNotes: [
      "¡Eso! 'Grazie mille!' o 'Grazie tante!'.",
      "'Prego' es de nada.",
      "'Scusa' es perdón.",
      "'Ciao' es hola/adiós."
    ],
    answer: 0, note: "Ojo con la 'z' en 'grazie': suena 'ts' (gratsie)."
  },
  {
    id: "S1_N3_7", week: "S1", subLevel: "N3", level: "N3", topic: "saludos", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👂 Escucha el audio y marca la opción correcta:",
    speak: "Piacere, sono Max!", phonetic: "pia-CHE-re, SO-no MAX",
    glossary: { piacere: "mucho gusto", sono: "soy" },
    options: ["Piacere, sono Max!", "Buonanotte, a domani!", "Permesso, grazie!", "Quanto costa?"],
    optionNotes: [
      "¡Muy bien! Se está presentando: 'Mucho gusto, soy Max'.",
      "No es despedida.",
      "No pide permiso.",
      "No pregunta precio."
    ],
    answer: 0, note: "'C + E' en 'piacere' suena 'che'."
  },
  {
    id: "S1_N3_8", week: "S1", subLevel: "N3", level: "N3", topic: "numeros", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "La cuenta total salió en 100 euros exactos entre todos. ¿Cómo se dice 100?",
    speak: "Sono cento euro", phonetic: "SO-no CHEN-to EU-ro",
    glossary: { cento: "100" },
    options: ["Cento", "Dieci", "Mille", "Venti"],
    optionNotes: [
      "¡Exacto! 'Cento' (suena 'chento') = 100.",
      "'Dieci' = 10.",
      "'Mille' = 1000.",
      "'Venti' = 20."
    ],
    answer: 0, note: "10 = dieci, 100 = cento, 1000 = mille."
  },
  {
    id: "S1_N3_9", week: "S1", subLevel: "N3", level: "N3", topic: "saludos", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "Cuando un grupo de amigos llega y saluda a todos juntos dicen: 'Ciao a tutti!'. Significa:",
    speak: "Ciao a tutti!", phonetic: "CHAO a TUT-ti",
    glossary: { tutti: "todos" },
    options: ["¡Hola a todos!", "¡Adiós para siempre!", "¡Gracias por todo!", "¡Buenas noches!"],
    optionNotes: [
      "¡Correcto! 'Ciao a tutti!' = hola a todos.",
      "No dice para siempre.",
      "Gracias por todo es 'grazie di tutto'.",
      "Buenas noches es 'buonasera'."
    ],
    answer: 0, note: "'Tutti' = todos; 'tutto' = todo."
  },
  {
    id: "S1_N3_10", week: "S1", subLevel: "N3", level: "N3", topic: "cortesia", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👂 Escucha el audio y elige qué frase escuchaste:",
    speak: "Grazie, altrettanto!", phonetic: "GRAT-tsie, al-tret-TAN-to",
    glossary: { altrettanto: "igualmente" },
    options: ["Grazie, altrettanto!", "Scusa, colpa mia!", "Sono quaranta euro", "Buongiorno raga!"],
    optionNotes: [
      "¡Excelente! 'Grazie, altrettanto!' = gracias, igualmente.",
      "No dice 'colpa mia'.",
      "No menciona ningún precio.",
      "No dice 'buongiorno'."
    ],
    answer: 0, note: "Doble 't' en 'altrettanto' se marca con fuerza."
  },

  // =====================================================================
  // S1 · N4 (10 ejercicios: Armar oraciones y producción activa)
  // =====================================================================
  {
    id: "S1_N4_1", week: "S1", subLevel: "N4", level: "N4", topic: "saludos", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#1e293b"/><text x="18" y="46" font-size="26">🌙 👋 🍝</text><text x="12" y="18" fill="#38bdf8" font-size="11" font-weight="bold">LLEGANDO A CENAR (8 PM)</text></svg>`,
    prompt: "Arma el saludo: 'Buenas noches chavos, ¿todo bien?'",
    speak: "Buonasera raga tutto bene", phonetic: "buo-na-SE-ra RA-ga TUT-to BE-ne",
    glossary: { raga: "chavos / banda" },
    targetTokens: ["Buonasera", "raga", "tutto", "bene"], extraTokens: ["Buongiorno", "male"],
    options: ["Buonasera raga tutto bene"], optionNotes: ["¡Perfecto! Saludo nocturno 100% natural."], answer: 0, note: "De noche siempre 'Buonasera'."
  },
  {
    id: "S1_N4_2", week: "S1", subLevel: "N4", level: "N4", topic: "cortesia", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#0f172a"/><text x="18" y="46" font-size="26">🧾 ✋ 😊</text><text x="12" y="18" fill="#34d399" font-size="11" font-weight="bold">PEDIR LA CUENTA</text></svg>`,
    prompt: "Arma la frase: 'Disculpa, la cuenta por favor'",
    speak: "Scusa il conto per favore", phonetic: "SKU-za il KON-to per fa-VO-re",
    glossary: { conto: "cuenta" },
    targetTokens: ["Scusa", "il", "conto", "per", "favore"], extraTokens: ["Prego", "denaro"],
    options: ["Scusa il conto per favore"], optionNotes: ["¡Bien! Directo y amable."], answer: 0, note: "'Il conto, per favore'."
  },
  {
    id: "S1_N4_3", week: "S1", subLevel: "N4", level: "N4", topic: "saludos", type: "sentence_builder", skill: "produccion", modes: ["normal"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#1e1b4b"/><text x="18" y="46" font-size="26">🤝 🇲🇽 🇮🇹</text><text x="12" y="18" fill="#c7d2fe" font-size="11" font-weight="bold">PRESENTARTE CON ALGUIEN NUEVO</text></svg>`,
    prompt: "Arma la presentación: 'Mucho gusto, soy Max, ¿cómo estás?'",
    speak: "Piacere sono Max come stai", phonetic: "pia-CHE-re SO-no MAX KO-me STAI",
    glossary: { piacere: "mucho gusto", "come stai": "¿cómo estás?" },
    targetTokens: ["Piacere", "sono", "Max", "come", "stai"], extraTokens: ["sei", "Prego"],
    options: ["Piacere sono Max come stai"], optionNotes: ["¡Eso! 'Piacere, sono...'."], answer: 0, note: "'Come stai?' = ¿cómo estás?"
  },
  {
    id: "S1_N4_4", week: "S1", subLevel: "N4", level: "N4", topic: "numeros", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#312e81"/><text x="18" y="46" font-size="26">💶 1️⃣5️⃣</text><text x="12" y="18" fill="#e0e7ff" font-size="11" font-weight="bold">DECIR EL TOTAL</text></svg>`,
    prompt: "Arma la frase: 'Son quince euros en total'",
    speak: "Sono quindici euro in totale", phonetic: "SO-no KUIN-di-chi EU-ro in to-TA-le",
    glossary: { quindici: "15" },
    targetTokens: ["Sono", "quindici", "euro", "in", "totale"], extraTokens: ["cinquanta", "È"],
    options: ["Sono quindici euro in totale"], optionNotes: ["¡Correcto! Plural usa 'Sono'."], answer: 0, note: "Para precios en plural se usa 'Sono...'."
  },
  {
    id: "S1_N4_5", week: "S1", subLevel: "N4", level: "N4", topic: "saludos", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#064e3b"/><text x="18" y="46" font-size="26">📱 🌃 👋</text><text x="12" y="18" fill="#a7f3d0" font-size="11" font-weight="bold">QUEDAR DE VERSE</text></svg>`,
    prompt: "Arma la despedida: 'Nos vemos esta noche, ¡adiós!'",
    speak: "Ci vediamo stasera ciao", phonetic: "chi ve-DIA-mo sta-SE-ra CHAO",
    glossary: { stasera: "esta noche" },
    targetTokens: ["Ci", "vediamo", "stasera", "ciao"], extraTokens: ["domani", "Si"],
    options: ["Ci vediamo stasera ciao"], optionNotes: ["¡Bien! 'Ci vediamo' = nos vemos."], answer: 0, note: "'Ci vediamo stasera'."
  },
  {
    id: "S1_N4_6", week: "S1", subLevel: "N4", level: "N4", topic: "cortesia", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Tu amigo te agradece por invitarle un café. ¿Cómo respondes súper natural?",
    speak: "Ma figurati, ci mancherebbe!", phonetic: "ma fi-GU-ra-ti",
    glossary: { figurati: "ni lo menciones / de nada" },
    options: ["Ma figurati!", "Per favore!", "Permesso!", "Buonasera!"],
    optionNotes: [
      "¡Exacto! 'Ma figurati!' suena súper cercano y natural.",
      "'Per favore' significa por favor.",
      "'Permesso' es con permiso.",
      "'Buonasera' es buenas noches."
    ],
    answer: 0, note: "'Ma figurati!' = ¡cómo crees, de nada!"
  },
  {
    id: "S1_N4_7", week: "S1", subLevel: "N4", level: "N4", topic: "numeros", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Quieres pedir 2 cafés y 1 botella de agua: '___ caffè e ___ bottiglia d'acqua.'",
    speak: "Due caffè e una bottiglia d'acqua", phonetic: "DU-e kaf-FÈ e U-na bot-TI-lia DAK-kua",
    glossary: { due: "2", una: "1 (femenino)" },
    options: ["Due / una", "Due / uno", "Dodici / una", "Venti / uno"],
    optionNotes: [
      "¡Bien! 'Bottiglia' es femenino, así que lleva 'una'.",
      "'Uno' es masculino.",
      "'Dodici' son 12 cafés.",
      "'Venti' son 20 cafés."
    ],
    answer: 0, note: "1 masculino = uno/un · 1 femenino = una."
  },
  {
    id: "S1_N4_8", week: "S1", subLevel: "N4", level: "N4", topic: "cortesia", type: "sentence_builder", skill: "produccion", modes: ["normal"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#1e293b"/><text x="18" y="46" font-size="26">🙏 ✨</text><text x="12" y="18" fill="#fbbf24" font-size="11" font-weight="bold">AGRADECER DE VERDAD</text></svg>`,
    prompt: "Arma la frase: 'Mil gracias, todo en orden'",
    speak: "Grazie mille tutto a posto", phonetic: "GRAT-tsie MIL-le TUT-to a POS-to",
    targetTokens: ["Grazie", "mille", "tutto", "a", "posto"], extraTokens: ["Prego", "cento"],
    options: ["Grazie mille tutto a posto"], optionNotes: ["¡Perfecto!"], answer: 0, note: "'Tutto a posto' = todo en orden."
  },
  {
    id: "S1_N4_9", week: "S1", subLevel: "N4", level: "N4", topic: "saludos", type: "mcq", skill: "produccion", modes: ["normal", "cancha"],
    prompt: "Llegaste 5 minutos tarde a la cancha y te disculpas con tus amigos:",
    speak: "Scusate il ritardo, raga!", phonetic: "sku-ZA-te il ri-TAR-do, RA-ga",
    glossary: { scusate: "disculpen (plural)", ritardo: "retraso" },
    options: ["Scusate il ritardo, raga!", "Prego il ritardo!", "Buonanotte raga!", "A domani raga!"],
    optionNotes: [
      "¡Exacto! Cuando le hablas a varios amigos usas 'Scusate' (plural).",
      "'Prego' no significa disculpen.",
      "No te estás yendo a dormir.",
      "No te estás despidiendo."
    ],
    answer: 0, note: "Singular = 'Scusa' · Plural (a varios) = 'Scusate'."
  },
  {
    id: "S1_N4_10", week: "S1", subLevel: "N4", level: "N4", topic: "numeros", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Dividen la cuenta de 60 euros entre 3 personas: 'Sono ___ euro a testa.'",
    speak: "Sono venti euro a testa", phonetic: "SO-no VEN-ti EU-ro a TES-ta",
    glossary: { venti: "20", "a testa": "por cabeza / por persona" },
    options: ["venti", "dodici", "trenta", "quindici"],
    optionNotes: [
      "¡Bien! 60 / 3 = 20 ('venti') 'a testa' (por persona).",
      "12 es 'dodici'.",
      "30 es 'trenta'.",
      "15 es 'quindici'."
    ],
    answer: 0, note: "'A testa' = por persona / por cabeza."
  },

  // =====================================================================
  // S1 · N5 (10 ejercicios: Jefe de Semana 1 — Mezcla rápida sin pistas)
  // =====================================================================
  {
    id: "S1_N5_1", week: "S1", subLevel: "N5", level: "N5", topic: "cortesia", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👑 Reto S1: Un italiano te dice 'Prego!' cuando entras por la puerta y luego 'Figurati!' cuando le das las gracias. ¿Qué significó cada una?",
    speak: "Prego! Figurati!", phonetic: "PRE-go! fi-GU-ra-ti!",
    options: ["1) Adelante/pasa · 2) De nada/ni lo menciones", "1) Por favor · 2) Fíjate", "1) Perdón · 2) Hasta mañana", "1) Gracias · 2) Con permiso"],
    optionNotes: [
      "¡Exacto! Dominaste los dos falsos amigos clásicos de cortesía.",
      "Ninguna significa 'por favor' ni 'fíjate'.",
      "Ninguna es despedida.",
      "Ninguna significa gracias."
    ],
    answer: 0, note: "'Prego' = adelante/de nada; 'Figurati' = ni lo menciones."
  },
  {
    id: "S1_N5_2", week: "S1", subLevel: "N5", level: "N5", topic: "numeros", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "👑 Reto S1: Pides dos tragos de 14 euros cada uno. El mesero dice: 'In totale sono ventotto euro'. ¿Está bien la suma?",
    speak: "In totale sono ventotto euro", phonetic: "ven-TOT-to EU-ro",
    options: ["Sí, 14 + 14 = 28 ('ventotto')", "No, 'ventotto' es 24", "No, 'ventotto' es 82", "No, 'ventotto' es 18"],
    optionNotes: [
      "¡Correcto! 'Venti' + 'otto' pierde la 'i' y queda 'ventotto' (28).",
      "24 es 'ventiquattro'.",
      "82 es 'ottantadue'.",
      "18 es 'diciotto'."
    ],
    answer: 0, note: "Venti + uno/otto pierde la vocal final: ventuno (21), ventotto (28)."
  },
  {
    id: "S1_N5_3", week: "S1", subLevel: "N5", level: "N5", topic: "saludos", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#312e81"/><text x="18" y="46" font-size="26">👑 🍻 👋</text><text x="12" y="18" fill="#e0e7ff" font-size="11" font-weight="bold">JEFE S1 · LLEGADA TARDE</text></svg>`,
    prompt: "👑 Arma la frase completa: 'Buenas noches a todos, disculpen el retraso'",
    speak: "Buonasera a tutti scusate il ritardo", phonetic: "buo-na-SE-ra a TUT-ti sku-ZA-te il ri-TAR-do",
    targetTokens: ["Buonasera", "a", "tutti", "scusate", "il", "ritardo"], extraTokens: ["Buongiorno", "Scusa"],
    options: ["Buonasera a tutti scusate il ritardo"], optionNotes: ["¡Impecable! Plural 'tutti' + plural 'scusate'."], answer: 0, note: "Concordancia plural perfecta."
  },
  {
    id: "S1_N5_4", week: "S1", subLevel: "N5", level: "N5", topic: "cortesia", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "👑 Reto S1: El mesero te desea 'Buona serata!' al salir del restaurante a las 9 PM. ¿Qué te desea y qué respondes?",
    speak: "Buona serata! Grazie, altrettanto!", phonetic: "BUO-na se-RA-ta! al-tret-TAN-to",
    options: ["Que pases buena noche; respondes 'Grazie, altrettanto!'", "Que duermas bien; respondes 'Buongiorno'", "Que pagues la cuenta; respondes 'Permesso'", "Que vuelvas mañana; respondes 'Figurati'"],
    optionNotes: [
      "¡Eso! 'Buona serata!' es para desear buena noche/salida; 'Altrettanto!' = igualmente.",
      "'Buonanotte' es para dormir.",
      "No habla de pagar.",
      "No dice que vuelvas mañana."
    ],
    answer: 0, note: "'Buonasera' (al llegar) vs 'Buona serata!' (al despedirse)."
  },
  {
    id: "S1_N5_5", week: "S1", subLevel: "N5", level: "N5", topic: "numeros", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "👑 Reto S1: Escuchas estos tres precios: 'quindici', 'quaranta', 'settantacinque'. ¿Cuáles son?",
    speak: "Quindici, quaranta, settantacinque", phonetic: "KUIN-di-chi, kua-RAN-ta, set-tan-ta-CHIN-kue",
    options: ["15, 40 y 75", "50, 14 y 65", "15, 14 y 70", "5, 40 y 57"],
    optionNotes: [
      "¡Crack! 15 (quindici), 40 (quaranta), 75 (settantacinque).",
      "50 es cinquanta y 14 es quattordici.",
      "14 es quattordici.",
      "5 es cinque."
    ],
    answer: 0, note: "Dominas los números clave de barra y cuentas."
  },
  {
    id: "S1_N5_6", week: "S1", subLevel: "N5", level: "N5", topic: "saludos", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👑 Reto S1: Diferencia entre 'A dopo', 'A presto' y 'A domani':",
    speak: "A dopo, a presto, a domani", phonetic: "a DO-po, a PRES-to, a do-MA-ni",
    options: ["Al rato (hoy), hasta pronto, hasta mañana", "Ayer, hoy, mañana", "Por favor, gracias, de nada", "Hola, mucho gusto, adiós"],
    optionNotes: [
      "¡Exacto! Tres despedidas cotidianas indispensables.",
      "No son adverbios de pasado.",
      "No son fórmulas de cortesía.",
      "No son saludos iniciales."
    ],
    answer: 0, note: "A dopo (al rato), A presto (pronto), A domani (mañana)."
  },
  {
    id: "S1_N5_7", week: "S1", subLevel: "N5", level: "N5", topic: "cortesia", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#064e3b"/><text x="18" y="46" font-size="26">💶 👥 🧾</text><text x="12" y="18" fill="#a7f3d0" font-size="11" font-weight="bold">DIVIDIR LA CUENTA</text></svg>`,
    prompt: "👑 Arma la frase: 'La cuenta por favor, son veinte euros por persona'",
    speak: "Il conto per favore sono venti euro a testa", phonetic: "il KON-to per fa-VO-re SO-no VEN-ti EU-ro a TES-ta",
    targetTokens: ["Il", "conto", "per", "favore", "sono", "venti", "euro", "a", "testa"], extraTokens: ["Prego", "quindici"],
    options: ["Il conto per favore sono venti euro a testa"], optionNotes: ["¡Nivel nativo!"], answer: 0, note: "'A testa' = por persona."
  },
  {
    id: "S1_N5_8", week: "S1", subLevel: "N5", level: "N5", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👑 Reto S1: ¿Cuál de estas palabras tiene un sonido 'CH' (como 'chico') al inicio?",
    speak: "Ciao, cento, ci vediamo", phonetic: "CHAO, CHEN-to, chi ve-DIA-mo",
    options: ["Cento (100)", "Conto (cuenta)", "Colpa (culpa)", "Come (cómo)"],
    optionNotes: [
      "¡Bien! C + E ('cento') suena 'chento'.",
      "C + O ('conto') suena 'konto'.",
      "C + O ('colpa') suena 'kolpa'.",
      "C + O ('come') suena 'kome'."
    ],
    answer: 0, note: "C + E/I = CH · C + A/O/U = K."
  },
  {
    id: "S1_N5_9", week: "S1", subLevel: "N5", level: "N5", topic: "saludos", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "👑 Reto S1: Te encuentras a un amigo en la calle y te dice 'Dimmi tutto!'. Quiere decir:",
    speak: "Ehi, dimmi tutto!", phonetic: "EI, DIM-mi TUT-to",
    options: ["¡Qué onda, cuéntame todo / qué pasa!", "Dime cuánto cuesta", "Dime dónde vives", "Dime la hora"],
    optionNotes: [
      "¡Exacto! Entre amigos 'Dimmi tutto!' es '¡qué onda, cuéntame!'.",
      "No pregunta precio.",
      "No pregunta dirección.",
      "No pregunta la hora."
    ],
    answer: 0, note: "'Dimmi tutto!' = cuéntame / qué se te ofrece."
  },
  {
    id: "S1_N5_10", week: "S1", subLevel: "N5", level: "N5", topic: "cortesia", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "👑 Cierre S1: Sales del bar después de brindar y pagar. Despídete como un local:",
    speak: "Grazie mille raga, buona serata, a dopo!", phonetic: "GRAT-tsie MIL-le RA-ga, BUO-na se-RA-ta, a DO-po",
    options: ["Grazie mille raga, buona serata, a dopo!", "Prego mille raga, buongiorno, niente!", "Scusa raga, il prezzo, domani!", "Figurati raga, benvenuto, ieri!"],
    optionNotes: [
      "¡Semana 1 superada al 100%! Todas las piezas en su lugar.",
      "'Prego mille' no existe y 'buongiorno' es de día.",
      "Mezcla palabras sin sentido.",
      "'Ieri' significa ayer."
    ],
    answer: 0, note: "¡Listo para la Semana 2!"
  }
];
