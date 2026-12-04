/* =====================================================================
   js/weeks/s4.js — Semana 4: Bar, antro, shots, cigarro, encendedor,
                      bailar y música (50 ejercicios únicos)
   Distribución: 10 en N1, 10 en N2, 10 en N3, 10 en N4, 10 en N5
   ===================================================================== */

export const S4_ITEMS = [
  // =====================================================================
  // S4 · N1 (10 ejercicios: Vocabulario esencial de barra, antro y noche)
  // =====================================================================
  {
    id: "S4_N1_1", week: "S4", subLevel: "N1", level: "N1", topic: "bar", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Llegas a la barra con un amigo y piden dos cervezas:",
    speak: "Due birre, per favore!", phonetic: "DU-e BIR-re, per fa-VO-re",
    glossary: { birra: "cerveza", birre: "cervezas" },
    options: ["Due birre, per favore!", "Due burri, grazie!", "Il conto, subitissimo!", "Un tavolo vuoto"],
    optionNotes: [
      "¡Exacto! Birra (singular) pasa a 'birre' en plural.",
      "'Burri' sería mantequillas (falso amigo).",
      "Eso pide la cuenta apenas llegando.",
      "'Tavolo vuoto' es mesa vacía."
    ],
    answer: 0, note: "1 birra → 2 birre."
  },
  {
    id: "S4_N1_2", week: "S4", subLevel: "N1", level: "N1", topic: "noche", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "Afuera del bar alguien te pregunta: 'Scusa, fumi? Hai un accendino?'. ¿Qué te pide?",
    speak: "Scusa, fumi? Hai un accendino?", phonetic: "SKU-za, FU-mi? hai un at-chen-DI-no",
    glossary: { fumare: "fumar", accendino: "encendedor" },
    options: ["¿Fumas? ¿Tienes un encendedor?", "¿Tienes fuego para cocinar?", "¿Quieres entrar a bailar?", "¿Te gusta esta canción?"],
    optionNotes: [
      "¡Bien! 'Fumi?' = ¿fumas? y 'accendino' = encendedor.",
      "Incorrecto: no habla de cocinar.",
      "Bailar se dice 'ballare'.",
      "Canción se dice 'canzone'."
    ],
    answer: 0, note: "'Accendino' = encendedor (del verbo 'accendere' = prender/encender)."
  },
  {
    id: "S4_N1_3", week: "S4", subLevel: "N1", level: "N1", topic: "noche", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Están en la barra y pides una ronda de 4 shots para el grupo:",
    speak: "Ci fai quattro cicchetti?", phonetic: "chi FAI KUAT-tro chik-KET-ti",
    glossary: { cicchetti: "shots / caballitos", "ci fai": "¿nos pones?" },
    options: ["Ci fai quattro cicchetti?", "Ci fai il conto?", "Dove sono le sigarette?", "Andiamo a dormire?"],
    optionNotes: [
      "¡Eso! En Italia a los shots se les llama 'cicchetti' o directamente 'shot'.",
      "Eso pide la cuenta, no shots.",
      "Eso pregunta dónde están los cigarros.",
      "Eso dice '¿nos vamos a dormir?'."
    ],
    answer: 0, note: "'Cicchetto / shot' = shot."
  },
  {
    id: "S4_N1_4", week: "S4", subLevel: "N1", level: "N1", topic: "noche", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "Tus amigos dicen: 'Stasera andiamo in discoteca a ballare!'. ¿Cuál es el plan?",
    speak: "Stasera andiamo in discoteca a ballare!", phonetic: "in dis-ko-TE-ka a bal-LA-re",
    glossary: { discoteca: "antro / club", ballare: "bailar" },
    options: ["Ir al antro a bailar esta noche", "Ir a estudiar a la biblioteca", "Ir a cenar pasta en casa", "Ir a correr al parque"],
    optionNotes: [
      "¡Correcto! 'Discoteca' (o 'locale') = antro/club; 'ballare' = bailar.",
      "Biblioteca es 'biblioteca'.",
      "Cenar es 'cenare'.",
      "Correr es 'correre'."
    ],
    answer: 0, note: "'Andare a ballare' = salir a bailar / ir al antro."
  },
  {
    id: "S4_N1_5", week: "S4", subLevel: "N1", level: "N1", topic: "noche", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Platicando en la barra le preguntas a alguien qué le gusta tomar:",
    speak: "Cosa ti piace bere?", phonetic: "KO-za ti PIA-che BE-re",
    glossary: { "ti piace": "te gusta", bere: "tomar / beber" },
    options: ["Cosa ti piace bere?", "Cosa ti piace mangiare?", "Dove vai a dormire?", "Quanto costa il biglietto?"],
    optionNotes: [
      "¡Exacto! 'Bere' = tomar/beber; 'Cosa ti piace bere?' = ¿qué te gusta tomar?",
      "'Mangiare' es comer, no tomar.",
      "Eso pregunta dónde vas a dormir.",
      "Eso pregunta cuánto cuesta el boleto."
    ],
    answer: 0, note: "Mi piace bere... = me gusta tomar..."
  },
  {
    id: "S4_N1_6", week: "S4", subLevel: "N1", level: "N1", topic: "bar", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Levantan los vasos o shots para brindar antes de tomar:",
    speak: "Cin cin! Alla salute!", phonetic: "chin CHIN! al-la sa-LU-te",
    glossary: { "cin cin": "¡salud! (brindis)", salute: "salud" },
    options: ["Cin cin! / Alla salute!", "Buon appetito!", "A domani!", "Permesso!"],
    optionNotes: [
      "¡Bien! En Italia se brinda diciendo 'Cin cin!' o 'Alla salute!' (mirando a los ojos).",
      "'Buon appetito' es para comida.",
      "'A domani' es hasta mañana.",
      "'Permesso' es con permiso."
    ],
    answer: 0, note: "Regla cultural: al brindar con 'Cin cin!' mira a los ojos y no cruces los brazos."
  },
  {
    id: "S4_N1_7", week: "S4", subLevel: "N1", level: "N1", topic: "noche", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "En el club suena un temazo y gritan: 'Che bella canzone! Andiamo in pista!'. ¿A dónde van?",
    speak: "Che bella canzone! Andiamo in pista!", phonetic: "ke BEL-la kan-TSO-ne! an-DIA-mo in PIS-ta",
    glossary: { canzone: "canción", pista: "pista de baile" },
    options: ["A la pista de baile porque les encantó la canción", "A la salida porque no les gustó", "Al guardarropa", "A la caja a pagar"],
    optionNotes: [
      "¡Exacto! 'Canzone' = canción, 'pista' = pista de baile.",
      "Salida es 'uscita'.",
      "Guardarropa es 'guardaroba'.",
      "Caja es 'cassa'."
    ],
    answer: 0, note: "'Andiamo in pista!' = ¡vamos a la pista a bailar!"
  },
  {
    id: "S4_N1_8", week: "S4", subLevel: "N1", level: "N1", topic: "noche", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Sales al área de fumar y pides un cigarro para prender:",
    speak: "Hai una sigaretta da accendere?", phonetic: "hai u-na si-ga-RET-ta da at-CHEN-de-re",
    glossary: { sigaretta: "cigarro", accendere: "prender / encender" },
    options: ["Hai una sigaretta da accendere?", "Hai un burro da mangiare?", "Hai una maglia larga?", "Hai un esame domani?"],
    optionNotes: [
      "¡Correcto! 'Sigaretta' = cigarro (coloquial también dicen 'una siga').",
      "Eso pide mantequilla para comer.",
      "Eso habla de una playera ancha.",
      "Eso habla de un examen."
    ],
    answer: 0, note: "Sigaretta = cigarro · Accendere = prender · Accendino = encendedor."
  },
  {
    id: "S4_N1_9", week: "S4", subLevel: "N1", level: "N1", topic: "noche", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "En el cartel de un bar dice: 'Stasera musica dal vivo e ingresso libero'. ¿Qué significa?",
    speak: "Stasera musica dal vivo e ingresso libero", phonetic: "MU-zi-ka dal VI-vo e in-GRES-so LI-be-ro",
    glossary: { "musica dal vivo": "música en vivo", "ingresso libero": "entrada gratis / cover libre" },
    options: ["Música en vivo y entrada gratis", "Música grabada y entrada cara", "Solo bebidas sin alcohol", "Cerrado por evento privado"],
    optionNotes: [
      "¡Bien! 'Musica dal vivo' = música en vivo, 'ingresso libero' = sin cover.",
      "Entrada cara sería 'ingresso caro'.",
      "Sin alcohol es 'analcolico'.",
      "Cerrado es 'chiuso'."
    ],
    answer: 0, note: "'Ingresso libero' = entrada libre / sin cover."
  },
  {
    id: "S4_N1_10", week: "S4", subLevel: "N1", level: "N1", topic: "bar", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "A las 7 PM tus amigos dicen: 'Facciamo aperitivo?'. ¿Qué es el 'aperitivo' en Italia?",
    speak: "Raga, facciamo aperitivo?", phonetic: "RA-ga, fat-CHA-mo a-pe-ri-TI-vo",
    glossary: { aperitivo: "precopeo / bebida con botana incluida (7-9 PM)" },
    options: ["Tomar un trago (Spritz, cerveza) con botana incluida antes de cenar", "Desayunar café con pan", "Ir a dormir la siesta", "Comprar en el supermercado"],
    optionNotes: [
      "¡Exacto! El ritual social #1 en Italia: pides tu bebida y te ponen botana/buffet.",
      "Desayuno es 'colazione'.",
      "Siesta es 'pisolino'.",
      "Supermercado es 'supermercato'."
    ],
    answer: 0, note: "'Fare aperitivo' = ir por unos tragos con botana antes de la fiesta."
  },

  // =====================================================================
  // S4 · N2 (10 ejercicios: Situaciones reales de antro, fiesta y barra)
  // =====================================================================
  {
    id: "S4_N2_1", week: "S4", subLevel: "N2", level: "N2", topic: "bar", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "En el aperitivo pides el clásico trago italiano naranja con hielo y prosecco:",
    speak: "Vorrei uno Spritz, per favore", phonetic: "vor-REI U-no SPRITS, per fa-VO-re",
    glossary: { ghiaccio: "hielo", cannuccia: "popote" },
    options: ["Vorrei uno Spritz, per favore", "Vorrei un latte caldo", "Vorrei il conto adesso", "Vorrei una sedia"],
    optionNotes: [
      "¡Eso! Aperol Spritz o Campari Spritz es el rey del aperitivo.",
      "'Latte caldo' es leche caliente.",
      "'Il conto' es la cuenta.",
      "'Sedia' es silla."
    ],
    answer: 0, note: "'Con ghiaccio' = con hielo · 'Senza ghiaccio' = sin hielo."
  },
  {
    id: "S4_N2_2", week: "S4", subLevel: "N2", level: "N2", topic: "noche", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "Tu amigo sale de fumar y dice: 'Ho finito le sigarette e il mio accendino è scarico!'. ¿Qué le pasó?",
    speak: "Ho finito le sigarette e l'accendino è scarico", phonetic: "ho fi-NI-to le si-ga-RET-te ... è SKA-ri-ko",
    glossary: { finito: "terminado / acabado", scarico: "sin gas / descargado" },
    options: ["Se le acabaron los cigarros y su encendedor ya no tiene gas", "Compró dos cajetillas nuevas", "Perdió su chamarra en el antro", "No quiere fumar hoy"],
    optionNotes: [
      "¡Exacto! 'Ho finito...' = se me acabaron... y 'scarico' = sin gas/batería.",
      "Compró sería 'ho comprato'.",
      "Chamarra es 'giacca'.",
      "No quiere sería 'non voglio'."
    ],
    answer: 0, note: "'Scarico' sirve para encendedor sin gas y para celular sin pila ('Ho il telefono scarico')."
  },
  {
    id: "S4_N2_3", week: "S4", subLevel: "N2", level: "N2", topic: "noche", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Quieres invitar la siguiente ronda de tragos a tus amigos ('¡Esta ronda la pago yo!'):",
    speak: "Questo giro lo offro io!", phonetic: "KUES-to YI-ro lo OF-fro IO",
    glossary: { giro: "ronda (de tragos)", offrire: "invitar / pagarle a otros" },
    options: ["Questo giro lo offro io!", "Questo giro lo paghi tu!", "Non ho più soldi!", "Chiudono il bar!"],
    optionNotes: [
      "¡Crack! En italiano 'offrire' significa invitar/pagar la cuenta de alguien más.",
      "Eso dice 'esta ronda la pagas tú'.",
      "Eso dice 'ya no tengo dinero'.",
      "Eso dice 'cierran el bar'."
    ],
    answer: 0, note: "'Offro io!' = ¡yo invito / yo pago!"
  },
  {
    id: "S4_N2_4", week: "S4", subLevel: "N2", level: "N2", topic: "noche", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "En el antro te preguntan: 'Ti piace questo locale o cambiamo posto?'. ¿Qué te preguntan?",
    speak: "Ti piace questo locale o cambiamo posto?", phonetic: "ti PIA-che KUES-to lo-KA-le o kam-BIA-mo POS-to",
    glossary: { locale: "antro / bar / lugar", "cambiamo posto": "¿cambiamos de lugar?" },
    options: ["¿Te gusta este antro o nos cambiamos de lugar?", "¿Te gusta esta comida?", "¿Quieres pedir taxi?", "¿Conoces al DJ?"],
    optionNotes: [
      "¡Bien! 'Locale' = bar/club/antro, 'cambiamo posto' = nos movemos a otro lado.",
      "Comida es 'cibo'.",
      "Taxi es 'taxi'.",
      "DJ es 'DJ'."
    ],
    answer: 0, note: "'Locale' es la palabra más común para cualquier bar, pub o antro."
  },
  {
    id: "S4_N2_5", week: "S4", subLevel: "N2", level: "N2", topic: "noche", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Alguien te invita a bailar y aceptas con buena vibra ('¡Va, vamos a bailar!'):",
    speak: "Dai, andiamo a ballare!", phonetic: "DAI, an-DIA-mo a bal-LA-re",
    glossary: { dai: "¡dale! / ¡va!", ballare: "bailar" },
    options: ["Dai, andiamo a ballare!", "No, sono stanco mortissimo", "Dov'è l'uscita?", "Che noia questa musica"],
    optionNotes: [
      "¡Eso! 'Dai, andiamo a ballare!' = ¡va, vamos a bailar!",
      "Eso dice que estás muerto de cansancio.",
      "Eso pregunta dónde está la salida.",
      "Eso dice 'qué aburrida esta música'."
    ],
    answer: 0, note: "'Andiamo a ballare!'."
  },
  {
    id: "S4_N2_6", week: "S4", subLevel: "N2", level: "N2", topic: "noche", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "Si un amigo te advierte: 'Bevi acqua ogni tanto, sennò domani hai i postumi!', ¿de qué te habla?",
    speak: "Bevi acqua, sennò domani hai i postumi!", phonetic: "BE-vi AK-kua, sen-NÒ do-MA-ni hai i POS-tu-mi",
    glossary: { sennò: "si no / de lo contrario", postumi: "cruda / resaca" },
    options: ["Que tomes agua o mañana tendrás cruda / resaca", "Que no tomes agua", "Que mañana hay examen", "Que el agua está cara"],
    optionNotes: [
      "¡Exacto! 'Avere i postumi' (o 'il doposbornia') = tener cruda/resaca.",
      "Dice que sí tomes agua ('Bevi acqua').",
      "No menciona exámenes.",
      "No habla del precio del agua."
    ],
    answer: 0, note: "'I postumi' = la cruda / resaca."
  },
  {
    id: "S4_N2_7", week: "S4", subLevel: "N2", level: "N2", topic: "noche", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Pides al DJ o a tu amigo que suba el volumen de la música:",
    speak: "Alza il volume, questa spacca!", phonetic: "AL-tsa il vo-LU-me, KUES-ta SPAK-ka",
    glossary: { alza: "sube", "spacca!": "¡está brutal / rompe!" },
    options: ["Alza il volume!", "Abbassa il volume!", "Spegni la musica!", "Basta così!"],
    optionNotes: [
      "¡Bien! 'Alza il volume!' = sube el volumen (y 'questa canzone spacca!' = esta rola está brutal).",
      "'Abbassa' es baja el volumen.",
      "'Spegni' es apaga.",
      "'Basta così' es ya estuvo bueno."
    ],
    answer: 0, note: "'Spacca!' en jerga juvenil significa 'está increíble / la rompe'."
  },
  {
    id: "S4_N2_8", week: "S4", subLevel: "N2", level: "N2", topic: "noche", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "En la entrada del club el guardia dice: 'C'è un po' di fila, ma scorre veloce'. ¿Qué pasa?",
    speak: "C'è un po' di fila, ma scorre veloce", phonetic: "chè un PO di FI-la, ma SKOR-re ve-LO-che",
    glossary: { fila: "fila / cola", "scorre veloce": "avanza rápido" },
    options: ["Hay un poco de fila, pero avanza rápido", "Ya no dejan entrar a nadie", "La fila está parada hace dos horas", "Necesitas reservación VIP"],
    optionNotes: [
      "¡Correcto! 'Fila' = fila/cola, 'scorre veloce' = avanza rápido.",
      "Sí dejan entrar.",
      "Dice que va rápido ('veloce').",
      "No pide reservación."
    ],
    answer: 0, note: "'Fare la fila' = hacer fila."
  },
  {
    id: "S4_N2_9", week: "S4", subLevel: "N2", level: "N2", topic: "bar", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "El bartender te pregunta qué shot quieres ('Che cicchetto prendete?') y pides tequila con limón:",
    speak: "Quattro tequila con limone, grazie!", phonetic: "KUAT-tro te-KI-la kon li-MO-ne",
    glossary: { limone: "limón", sale: "sal" },
    options: ["Quattro tequila con limone e sale!", "Quattro cappuccino con zucchero!", "Quattro acqua naturale!", "Quattro caffè freddi!"],
    optionNotes: [
      "¡Eso! 'Limone e sale' = limón y sal.",
      "Eso pide capuchinos.",
      "Eso pide agua natural.",
      "Eso pide cafés fríos."
    ],
    answer: 0, note: "'Con ghiaccio' (con hielo), 'liscio' (solo/derecho)."
  },
  {
    id: "S4_N2_10", week: "S4", subLevel: "N2", level: "N2", topic: "noche", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "A las 3 AM alguien dice: 'Che serata assurda, mi sono divertito un sacco!'. ¿Cómo estuvo la fiesta?",
    speak: "Che serata assurda, mi sono divertito un sacco!", phonetic: "ke se-RA-ta as-SUR-da ... un SAK-ko",
    glossary: { serata: "noche de fiesta", "un sacco": "muchísimo / un montón" },
    options: ["¡Qué noche tan increíble, me divertí muchísimo!", "Qué noche tan aburrida", "Me quiero ir desde las 10", "Perdí mi cartera"],
    optionNotes: [
      "¡Exacto! 'Serata' = noche de salida/fiesta, 'un sacco' = un montón/muchísimo.",
      "Aburrida sería 'noiosa'.",
      "No dice que se quería ir.",
      "No menciona cartera."
    ],
    answer: 0, note: "'Un sacco' = muchísimo (ej. 'Mi piace un sacco!' = me gusta un buen)."
  },

  // =====================================================================
  // S4 · N3 (10 ejercicios: Oído nocturno, verbos bere/uscire/ballare)
  // =====================================================================
  {
    id: "S4_N3_1", week: "S4", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "👂 Escucha el audio y elige la frase exacta que dijeron:",
    speak: "Scusa, fumi? Hai un accendino?", phonetic: "SKU-za, FU-mi? hai un at-chen-DI-no",
    options: ["Scusa, fumi? Hai un accendino?", "Cosa ti piace bere?", "Questo giro lo offro io!", "Alza il volume!"],
    optionNotes: [
      "¡Buen oído! Dijeron 'Scusa, fumi? Hai un accendino?'.",
      "No preguntó qué te gusta tomar.",
      "No dijo 'questo giro lo offro io'.",
      "No dijo 'alza il volume'."
    ],
    answer: 0, note: "'Accendino' lleva doble 'c' sonando como 'tch' (at-chen-di-no)."
  },
  {
    id: "S4_N3_2", week: "S4", subLevel: "N3", level: "N3", topic: "verbos", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Conjuga 'bere' (beber/tomar) para 'nosotros': 'Stasera ___ poco perché domani guidiamo.'",
    speak: "Stasera beviamo poco", phonetic: "sta-SE-ra be-VIA-mo PO-ko",
    glossary: { beviamo: "tomamos / bebemos", guidiamo: "manejamos" },
    options: ["beviamo", "beriamo", "bevo", "bevono"],
    optionNotes: [
      "¡Exacto! 'Bere' es irregular: io bevo, tu bevi, lui beve, noi beviamo.",
      "'Beriamo' no existe.",
      "'Bevo' es 'yo tomo'.",
      "'Bevono' es 'ellos toman'."
    ],
    answer: 0, note: "Bere: io bevo, tu bevi, lui beve, noi beviamo."
  },
  {
    id: "S4_N3_3", week: "S4", subLevel: "N3", level: "N3", topic: "verbos", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Conjuga 'uscire' (salir de fiesta) para 'yo': 'Stasera ___ con i miei amici!'",
    speak: "Stasera esco con i miei amici!", phonetic: "sta-SE-ra ES-ko kon i MIEI a-MI-chi",
    glossary: { esco: "salgo (verbo uscire)" },
    options: ["esco", "uscio", "esce", "usciamo"],
    optionNotes: [
      "¡Bien! 'Uscire' cambia raíz en singular: io esco, tu esci, lui esce, noi usciamo.",
      "'Uscio' es un sustantivo antiguo (puerta), no el verbo.",
      "'Esce' es 'él/ella sale'.",
      "'Usciamo' es 'nosotros salimos'."
    ],
    answer: 0, note: "Uscire: io esco, tu esci, lui esce, noi usciamo!"
  },
  {
    id: "S4_N3_4", week: "S4", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "👂 Escucha el audio y marca la opción correcta:",
    speak: "Ci fai quattro cicchetti?", phonetic: "chi FAI KUAT-tro chik-KET-ti",
    options: ["Ci fai quattro cicchetti?", "Due birre, per favore!", "Che bella canzone!", "Facciamo aperitivo?"],
    optionNotes: [
      "¡Exacto! Pidió 4 shots ('cicchetti').",
      "No pidió cervezas.",
      "No habló de ninguna canción.",
      "No dijo 'aperitivo'."
    ],
    answer: 0, note: "'Cicchetti' suena 'chik-ket-ti'."
  },
  {
    id: "S4_N3_5", week: "S4", subLevel: "N3", level: "N3", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Fusión de preposición: 'Vamos a bailar en la pista' (su + la = sulla): 'Andiamo a ballare ___ pista!'",
    speak: "Andiamo a ballare sulla pista!", phonetic: "an-DIA-mo a bal-LA-re SUL-la PIS-ta",
    options: ["sulla", "su la", "della", "alla"],
    optionNotes: [
      "¡Correcto! 'Su + la' siempre se fusiona en 'sulla' (también se dice 'in pista').",
      "En italiano nunca se escribe separado 'su la'.",
      "'Della' significa 'de la'.",
      "'Alla' significa 'a la'."
    ],
    answer: 0, note: "In pista / sulla pista = en la pista de baile."
  },
  {
    id: "S4_N3_6", week: "S4", subLevel: "N3", level: "N3", topic: "verbos", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Preguntas a un grupo de amigos si van a salir hoy ('uscire' en ustedes): 'Raga, ___ stasera?'",
    speak: "Raga, uscite stasera?", phonetic: "RA-ga, u-SHI-te sta-SE-ra",
    glossary: { uscite: "¿salen (ustedes)?" },
    options: ["uscite", "escite", "usciamo", "escono"],
    optionNotes: [
      "¡Eso! En 'noi' y 'voi' vuelve la 'u': 'usciamo' (salimos), 'uscite' (salen).",
      "'Escite' no existe.",
      "'Usciamo' es 'nosotros salimos'.",
      "'Escono' es 'ellos salen'."
    ],
    answer: 0, note: "Usciamo? = ¿Salimos? · Uscite? = ¿Salen?"
  },
  {
    id: "S4_N3_7", week: "S4", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "👂 Escucha el audio y elige qué frase dijeron:",
    speak: "Cosa ti piace bere?", phonetic: "KO-za ti PIA-che BE-re",
    options: ["Cosa ti piace bere?", "Hai una sigaretta da accendere?", "Cin cin! Alla salute!", "C'è un po' di fila"],
    optionNotes: [
      "¡Muy bien! 'Cosa ti piace bere?' = ¿qué te gusta tomar?",
      "No pidió cigarro.",
      "No brindó.",
      "No habló de la fila."
    ],
    answer: 0, note: "'Piace' suena 'pia-che'."
  },
  {
    id: "S4_N3_8", week: "S4", subLevel: "N3", level: "N3", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Para decir 'Me gusta bailar' usas 'Mi piace ballare', pero si te gustan DOS cosas ('Me gustan los shots') dices:",
    speak: "Mi piacciono i cicchetti!", phonetic: "mi PIAT-cho-no i chik-KET-ti",
    glossary: { "mi piace": "me gusta (singular / verbo)", "mi piacciono": "me gustan (plural)" },
    options: ["Mi piacciono i cicchetti!", "Mi piace i cicchetti!", "Ti piace i cicchetti!", "Ci piace i cicchetti!"],
    optionNotes: [
      "¡Crack! Singular/verbo = 'Mi piace'; Plural = 'Mi piacciono'.",
      "'Mi piace' es solo para singular.",
      "'Ti piace' es 'te gusta'.",
      "'Ci piace' es 'nos gusta'."
    ],
    answer: 0, note: "Mi piace la musica (singular) · Mi piacciono le canzoni (plural)."
  },
  {
    id: "S4_N3_9", week: "S4", subLevel: "N3", level: "N3", topic: "noche", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "¿Cuál es la diferencia entre 'accendere' y 'accendino'?",
    speak: "Accendere con l'accendino", phonetic: "at-CHEN-de-re kon lat-chen-DI-no",
    options: ["'Accendere' es el verbo (prender/encender) y 'accendino' es el objeto (encendedor)", "Significan lo mismo", "'Accendere' es cigarro y 'accendino' es cenicero", "'Accendere' es apagar"],
    optionNotes: [
      "¡Exacto! El sufijo '-ino' forma el aparato/objeto ('encendedor').",
      "Uno es verbo y el otro sustantivo.",
      "Cenicero es 'posacenere'.",
      "Apagar se dice 'spegnere'."
    ],
    answer: 0, note: "Accendere (prender) ↔ Spegnere (apagar)."
  },
  {
    id: "S4_N3_10", week: "S4", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "👂 Escucha el audio y selecciona la frase exacta:",
    speak: "Stasera andiamo in discoteca a ballare!", phonetic: "sta-SE-ra an-DIA-mo in dis-ko-TE-ka a bal-LA-re",
    options: ["Stasera andiamo in discoteca a ballare!", "Stasera musica dal vivo e ingresso libero", "Ho finito le sigarette", "Alza il volume, questa spacca!"],
    optionNotes: [
      "¡Buen oído! Plan nocturno captado.",
      "No dijo 'musica dal vivo'.",
      "No habló de cigarros.",
      "No dijo 'alza il volume'."
    ],
    answer: 0, note: "'In discoteca' = al antro."
  },

  // =====================================================================
  // S4 · N4 (10 ejercicios: Armar oraciones de fiesta, cigarro, shots y baile)
  // =====================================================================
  {
    id: "S4_N4_1", week: "S4", subLevel: "N4", level: "N4", topic: "noche", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#3b0764"/><text x="18" y="46" font-size="26">🚬 🔥 ❓</text><text x="12" y="18" fill="#f3e8ff" font-size="11" font-weight="bold">AFUERA DEL BAR · ENCENDEDOR</text></svg>`,
    prompt: "Arma la pregunta: 'Disculpa, ¿tienes un encendedor para prender?'",
    speak: "Scusa hai un accendino da accendere", phonetic: "SKU-za hai un at-chen-DI-no da at-CHEN-de-re",
    glossary: { accendino: "encendedor", accendere: "prender" },
    targetTokens: ["Scusa", "hai", "un", "accendino", "da", "accendere"], extraTokens: ["ho", "spegnere"],
    options: ["Scusa hai un accendino da accendere"], optionNotes: ["¡Perfecto! Frase clave afuera de cualquier antro."], answer: 0, note: "'Hai un accendino da accendere?'."
  },
  {
    id: "S4_N4_2", week: "S4", subLevel: "N4", level: "N4", topic: "noche", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#4c1d95"/><text x="18" y="46" font-size="26">🥃 🥃 💃</text><text x="12" y="18" fill="#ddd6fe" font-size="11" font-weight="bold">SHOTS Y PISTA DE BAILE</text></svg>`,
    prompt: "Arma la frase: 'Tomamos dos shots y vamos a bailar'",
    speak: "Prendiamo due cicchetti e andiamo a ballare", phonetic: "pren-DIA-mo DU-e chik-KET-ti e an-DIA-mo a bal-LA-re",
    targetTokens: ["Prendiamo", "due", "cicchetti", "e", "andiamo", "a", "ballare"], extraTokens: ["Prendo", "Vado"],
    options: ["Prendiamo due cicchetti e andiamo a ballare"], optionNotes: ["¡Eso! 'Prendiamo' + 'andiamo a ballare'."], answer: 0, note: "En Italia pedir bebida se dice 'prendere' ('Prendiamo due birre')."
  },
  {
    id: "S4_N4_3", week: "S4", subLevel: "N4", level: "N4", topic: "noche", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#0f172a"/><text x="18" y="46" font-size="26">🍹 🍷 ❓</text><text x="12" y="18" fill="#38bdf8" font-size="11" font-weight="bold">ROMPER EL HIELO EN LA BARRA</text></svg>`,
    prompt: "Arma la pregunta: '¿Qué te gusta tomar en la fiesta?'",
    speak: "Cosa ti piace bere alla festa", phonetic: "KO-za ti PIA-che BE-re al-la FES-ta",
    targetTokens: ["Cosa", "ti", "piace", "bere", "alla", "festa"], extraTokens: ["mangiare", "mi"],
    options: ["Cosa ti piace bere alla festa"], optionNotes: ["¡Bien! Directo y natural."], answer: 0, note: "'Cosa ti piace bere?'."
  },
  {
    id: "S4_N4_4", week: "S4", subLevel: "N4", level: "N4", topic: "noche", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#312e81"/><text x="18" y="46" font-size="26">🎧 🎸 🌃</text><text x="12" y="18" fill="#e0e7ff" font-size="11" font-weight="bold">MÚSICA EN VIVO</text></svg>`,
    prompt: "Arma la frase: 'Esta noche hay música en vivo en el club'",
    speak: "Stasera c'è musica dal vivo al locale", phonetic: "sta-SE-ra chè MU-zi-ka dal VI-vo al lo-KA-le",
    targetTokens: ["Stasera", "c'è", "musica", "dal", "vivo", "al", "locale"], extraTokens: ["ci sono", "domani"],
    options: ["Stasera c'è musica dal vivo al locale"], optionNotes: ["¡Impecable!"], answer: 0, note: "'Musica dal vivo' = música en vivo."
  },
  {
    id: "S4_N4_5", week: "S4", subLevel: "N4", level: "N4", topic: "bar", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#064e3b"/><text x="18" y="46" font-size="26">🍻 💸 🙌</text><text x="12" y="18" fill="#a7f3d0" font-size="11" font-weight="bold">INVITAR LA RONDA</text></svg>`,
    prompt: "Arma la frase: '¡Chavos, esta ronda la invito yo!'",
    speak: "Raga questo giro lo offro io", phonetic: "RA-ga KUES-to YI-ro lo OF-fro IO",
    targetTokens: ["Raga", "questo", "giro", "lo", "offro", "io"], extraTokens: ["paghi", "tu"],
    options: ["Raga questo giro lo offro io"], optionNotes: ["¡Crack! Te ganas a toda la mesa."], answer: 0, note: "'Lo offro io' = lo invito/pago yo."
  },
  {
    id: "S4_N4_6", week: "S4", subLevel: "N4", level: "N4", topic: "noche", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Quieres decir 'Me gustan mucho las canciones de este DJ': '___ un sacco le canzoni di questo DJ!'",
    speak: "Mi piacciono un sacco le canzoni di questo DJ!", phonetic: "mi PIAT-cho-no un SAK-ko le kan-TSO-ni",
    options: ["Mi piacciono", "Mi piace", "Ti piacciono", "Ci piace"],
    optionNotes: [
      "¡Exacto! Como 'le canzoni' es plural, va 'Mi piacciono'.",
      "'Mi piace' es solo para singular.",
      "'Ti piacciono' es 'te gustan'.",
      "'Ci piace' es 'nos gusta'."
    ],
    answer: 0, note: "Plural = 'Mi piacciono'."
  },
  {
    id: "S4_N4_7", week: "S4", subLevel: "N4", level: "N4", topic: "noche", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Le pides un cigarro a tu amigo: '¿Me das un cigarro?' → 'Mi dai ___?'",
    speak: "Mi dai una sigaretta?", phonetic: "mi DAI u-na si-ga-RET-ta",
    options: ["una sigaretta", "un accendino", "un bicchiere", "una canzone"],
    optionNotes: [
      "¡Bien! 'Una sigaretta' (o coloquial 'una siga').",
      "'Un accendino' es un encendedor.",
      "'Un bicchiere' es un vaso.",
      "'Una canzone' es una canción."
    ],
    answer: 0, note: "'Mi dai...?' = ¿me das...?"
  },
  {
    id: "S4_N4_8", week: "S4", subLevel: "N4", level: "N4", topic: "noche", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#1e293b"/><text x="18" y="46" font-size="26">🔊 🎶 🔥</text><text x="12" y="18" fill="#fbbf24" font-size="11" font-weight="bold">SUBIR LA MÚSICA</text></svg>`,
    prompt: "Arma la frase: 'Sube el volumen, ¡esta canción está brutal!'",
    speak: "Alza il volume questa canzone spacca", phonetic: "AL-tsa il vo-LU-me KUES-ta kan-TSO-ne SPAK-ka",
    targetTokens: ["Alza", "il", "volume", "questa", "canzone", "spacca"], extraTokens: ["Abbassa", "noia"],
    options: ["Alza il volume questa canzone spacca"], optionNotes: ["¡Puro flow italiano!"], answer: 0, note: "'Spacca!' = está brutal."
  },
  {
    id: "S4_N4_9", week: "S4", subLevel: "N4", level: "N4", topic: "verbos", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Completa con 'uscire' (yo salgo): 'Stasera non studio, ___ con voi!'",
    speak: "Stasera non studio, esco con voi!", phonetic: "sta-SE-ra non STU-dio, ES-ko kon VOI",
    options: ["esco", "uscio", "esci", "usciamo"],
    optionNotes: [
      "¡Correcto! 'Io esco' = yo salgo.",
      "'Uscio' no es el verbo conjugado.",
      "'Esci' es 'tú sales'.",
      "'Usciamo' es 'nosotros salimos'."
    ],
    answer: 0, note: "Io esco = yo salgo."
  },
  {
    id: "S4_N4_10", week: "S4", subLevel: "N4", level: "N4", topic: "bar", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Pides al bartender que te ponga 4 shots ('¿Nos pones 4 shots?'): '___ quattro cicchetti?'",
    speak: "Ci fai quattro cicchetti?", phonetic: "chi FAI KUAT-tro chik-KET-ti",
    options: ["Ci fai", "Ci sei", "Ci hai", "Ci vai"],
    optionNotes: [
      "¡Exacto! 'Ci fai...?' (literal: ¿nos haces...?) es la forma #1 de pedirle al bartender.",
      "'Ci sei' es 'estás ahí'.",
      "'Ci hai' es coloquial para 'tienes'.",
      "'Ci vai' es 'vas ahí'."
    ],
    answer: 0, note: "'Ci fai due birre / quattro shot?'."
  },

  // =====================================================================
  // S4 · N5 (10 ejercicios: Jefe de Semana 4 — Noche completa)
  // =====================================================================
  {
    id: "S4_N5_1", week: "S4", subLevel: "N5", level: "N5", topic: "noche", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "👑 Reto S4: Traduce este diálogo real afuera del antro: 'Scusa, fumi? Hai una sigaretta da accendere? Il mio accendino è scarico!'",
    speak: "Scusa, fumi? Hai una sigaretta da accendere? Il mio accendino è scarico!", phonetic: "FU-mi? ... si-ga-RET-ta da at-CHEN-de-re ... at-chen-DI-no è SKA-ri-ko",
    options: ["Disculpa, ¿fumas? ¿Tienes un cigarro para prender? ¡Mi encendedor no tiene gas!", "Disculpa, ¿bailas? ¿Tienes bebida? ¡Mi teléfono está apagado!", "Disculpa, ¿entras? ¿Tienes boleto? ¡La fila es larga!", "Disculpa, ¿tomas? ¿Tienes vaso? ¡Se acabó el hielo!"],
    optionNotes: [
      "¡Perfecto! Dominaste todo el vocabulario de cigarro y encendedor.",
      "No habla de bailar ni de teléfono.",
      "No habla de boletos ni fila.",
      "No habla de vasos ni hielo."
    ],
    answer: 0, note: "Fumare, sigaretta, accendere, accendino, scarico."
  },
  {
    id: "S4_N5_2", week: "S4", subLevel: "N5", level: "N5", topic: "noche", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#312e81"/><text x="18" y="46" font-size="26">👑 🪩 💃</text><text x="12" y="18" fill="#e0e7ff" font-size="11" font-weight="bold">JEFE S4 · SALIR AL ANTRO</text></svg>`,
    prompt: "👑 Arma la invitación: 'Esta noche salimos y vamos al antro a bailar'",
    speak: "Stasera usciamo e andiamo in discoteca a ballare", phonetic: "sta-SE-ra u-SHIA-mo e an-DIA-mo in dis-ko-TE-ka a bal-LA-re",
    targetTokens: ["Stasera", "usciamo", "e", "andiamo", "in", "discoteca", "a", "ballare"], extraTokens: ["esco", "vado"],
    options: ["Stasera usciamo e andiamo in discoteca a ballare"], optionNotes: ["¡Impecable! 'Usciamo' + 'andiamo a ballare'."], answer: 0, note: "Uscire + andare a ballare."
  },
  {
    id: "S4_N5_3", week: "S4", subLevel: "N5", level: "N5", topic: "noche", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "👑 Reto S4: Identifica qué significan: 'aperitivo', 'cicchetto', 'postumi', 'giro':",
    speak: "Aperitivo, cicchetto, giro, postumi", phonetic: "a-pe-ri-TI-vo, chik-KET-to, YI-ro, POS-tu-mi",
    options: ["Precopeo con botana · Shot · Ronda de tragos · Cruda/resaca", "Desayuno · Café · Cuenta · Propina", "Entrada · Pista · Canción · Salida", "Cigarro · Encendedor · Ceniza · Humo"],
    optionNotes: [
      "¡Crack! Cuatro palabras de oro de la vida nocturna italiana.",
      "No son términos de desayuno.",
      "No son partes del antro.",
      "No son términos de tabaco."
    ],
    answer: 0, note: "Vocabulario real de fiesta."
  },
  {
    id: "S4_N5_4", week: "S4", subLevel: "N5", level: "N5", topic: "bar", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "👑 Reto S4: Estás en la barra con 3 amigos. Pides 4 shots, brindas y dices que invitas tú:",
    speak: "Ci fai quattro cicchetti? Questo giro lo offro io, cin cin!", phonetic: "chi FAI KUAT-tro chik-KET-ti? KUES-to YI-ro lo OF-fro IO, chin CHIN",
    options: ["Ci fai quattro cicchetti? Questo giro lo offro io, cin cin!", "Ci fai il conto? Questo giro lo paghi tu, buonanotte!", "Dov'è il bagno? Ho finito le sigarette, scusa!", "Vorrei un cappuccino, buon appetito, a domani!"],
    optionNotes: [
      "¡Nivel nativo! Te mueves en cualquier barra de Milán, Roma o Bolonia.",
      "Eso pide la cuenta y dice buenas noches.",
      "Eso pregunta por el baño.",
      "Eso pide un capuchino."
    ],
    answer: 0, note: "Combo completo de barra."
  },
  {
    id: "S4_N5_5", week: "S4", subLevel: "N5", level: "N5", topic: "noche", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#064e3b"/><text x="18" y="46" font-size="26">🥂 👀 ✨</text><text x="12" y="18" fill="#a7f3d0" font-size="11" font-weight="bold">JEFE S4 · ROMPER EL HIELO</text></svg>`,
    prompt: "👑 Arma la frase: '¿Qué te gusta tomar? Esta ronda la invito yo'",
    speak: "Cosa ti piace bere questo giro lo offro io", phonetic: "KO-za ti PIA-che BE-re KUES-to YI-ro lo OF-fro IO",
    targetTokens: ["Cosa", "ti", "piace", "bere", "questo", "giro", "lo", "offro", "io"], extraTokens: ["mangiare", "paghi"],
    options: ["Cosa ti piace bere questo giro lo offro io"], optionNotes: ["¡Brutal!"], answer: 0, note: "Frase infalible para socializar."
  },
  {
    id: "S4_N5_6", week: "S4", subLevel: "N5", level: "N5", topic: "noche", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "👑 Reto S4: Cuando alguien dice 'Che serata assurda, mi sono divertito un sacco!', ¿qué significa 'un sacco'?",
    speak: "Mi sono divertito un sacco!", phonetic: "mi SO-no di-ver-TI-to un SAK-ko",
    options: ["Muchísimo / un montón / un buen", "Un poco / casi nada", "Nada en absoluto", "Demasiado caro"],
    optionNotes: [
      "¡Exacto! 'Un sacco' es la forma coloquial favorita para decir 'muchísimo'.",
      "Un poco es 'un po''.",
      "Nada es 'per niente'.",
      "Caro es 'caro'."
    ],
    answer: 0, note: "'Mi piace un sacco' = me gusta muchísimo."
  },
  {
    id: "S4_N5_7", week: "S4", subLevel: "N5", level: "N5", topic: "verbos", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "👑 Reto S4: Completa correctamente: 'Yo salgo a las 11 y nosotros tomamos dos cervezas' → 'Io ___ alle undici e noi ___ due birre.'",
    speak: "Io esco alle undici e noi beviamo due birre", phonetic: "IO ES-ko AL-le UN-di-chi e NOI be-VIA-mo DU-e BIR-re",
    options: ["esco / beviamo", "uscio / beriamo", "esce / bevono", "usciamo / bevo"],
    optionNotes: [
      "¡Bien! 'Io esco' (uscire) + 'noi beviamo' (bere).",
      "Formas inexistentes.",
      "Cambia a 'él' y 'ellos'.",
      "Invierte 'nosotros' y 'yo'."
    ],
    answer: 0, note: "Uscire (esco) + Bere (beviamo)."
  },
  {
    id: "S4_N5_8", week: "S4", subLevel: "N5", level: "N5", topic: "noche", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#1e293b"/><text x="18" y="46" font-size="26">🎶 💃 🔥</text><text x="12" y="18" fill="#38bdf8" font-size="11" font-weight="bold">JEFE S4 · EN LA PISTA</text></svg>`,
    prompt: "👑 Arma la frase: '¡Qué buena canción, vamos a la pista a bailar!'",
    speak: "Che bella canzone andiamo in pista a ballare", phonetic: "ke BEL-la kan-TSO-ne an-DIA-mo in PIS-ta a bal-LA-re",
    targetTokens: ["Che", "bella", "canzone", "andiamo", "in", "pista", "a", "ballare"], extraTokens: ["brutta", "dormire"],
    options: ["Che bella canzone andiamo in pista a ballare"], optionNotes: ["¡Pura energía!"], answer: 0, note: "'In pista a ballare'."
  },
  {
    id: "S4_N5_9", week: "S4", subLevel: "N5", level: "N5", topic: "noche", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "👑 Reto S4: Diferencia entre 'liscio', 'con ghiaccio' y 'analcolico' al pedir en barra:",
    speak: "Liscio, con ghiaccio o analcolico", phonetic: "LI-sho, kon GIAT-cho o a-nal-KO-li-ko",
    options: ["Solo/derecho · Con hielo · Sin alcohol", "Con limón · Sin sal · Muy frío", "Doble · Grande · Pequeño", "Caliente · Tibio · Helado"],
    optionNotes: [
      "¡Exacto! Tres palabras clave para personalizar cualquier bebida en barra.",
      "Limón y sal es 'limone e sale'.",
      "Doble es 'doppio'.",
      "Caliente es 'caldo'."
    ],
    answer: 0, note: "Liscio = solo/derecho · Con ghiaccio = con hielo · Analcolico = sin alcohol."
  },
  {
    id: "S4_N5_10", week: "S4", subLevel: "N5", level: "N5", topic: "noche", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "👑 Cierre S4: Resumen de una noche épica: '¡Qué noche tan increíble, me divertí muchísimo, salud!'",
    speak: "Che serata assurda, mi sono divertito un sacco, cin cin!", phonetic: "ke se-RA-ta as-SUR-da, mi SO-no di-ver-TI-to un SAK-ko, chin CHIN",
    options: ["Che serata assurda, mi sono divertito un sacco, cin cin!", "Che noia assurda, ho i postumi adesso, buongiorno!", "Che fila lunga, il mio accendino è scarico, permesso!", "Che conto caro, non ho più soldi, arrivederci!"],
    optionNotes: [
      "¡Semana 4 superada al 100%! Ya dominas bar, antro, shots, cigarro, baile y música.",
      "Eso dice 'qué aburrimiento, tengo cruda'.",
      "Eso dice 'qué fila larga, mi encendedor no tiene gas'.",
      "Eso dice 'qué cuenta cara, ya no tengo dinero'."
    ],
    answer: 0, note: "¡Listo para la Semana 5 (Fútbol real y jerga de cancha)!"
  }
];
