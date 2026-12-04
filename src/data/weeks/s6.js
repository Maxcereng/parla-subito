/* =====================================================================
   js/weeks/s6.js — Semana 6: Universidad, chisme, memes, sbatti y
                      figuraccia (50 ejercicios únicos)
   Distribución: 10 en N1, 10 en N2, 10 en N3, 10 en N4, 10 en N5
   ===================================================================== */

export const S6_ITEMS = [
  // =====================================================================
  // S6 · N1 (10 ejercicios: Vocabulario clave de uni, chisme y cultura pop)
  // =====================================================================
  {
    id: "S6_N1_1", week: "S6", subLevel: "N1", level: "N1", topic: "cotidiano", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "Tu amiga te escribe: 'Ti devo raccontare un pettegolezzo assurdo!'. ¿Qué quiere contarte?",
    speak: "Ti devo raccontare un pettegolezzo!", phonetic: "ti DE-vo rak-kon-TA-re un pet-te-go-LET-tso",
    glossary: { raccontare: "contar / relatar", pettegolezzo: "chisme / gossip" },
    options: ["Un chisme buenísimo", "Una tarea difícil", "Un problema con el tren", "Una receta de cocina"],
    optionNotes: [
      "¡Exacto! 'Pettegolezzo' (o 'gossip') = chisme.",
      "Tarea se dice 'compito'.",
      "Tren se dice 'treno'.",
      "Receta se dice 'ricetta'."
    ],
    answer: 0, note: "'Pettegolezzo' / 'gossip' = chisme."
  },
  {
    id: "S6_N1_2", week: "S6", subLevel: "N1", level: "N1", topic: "cotidiano", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "Te mandan una foto al grupo de WhatsApp y escriben: 'Questo meme mi fa morire!'. ¿Qué dicen?",
    speak: "Questo meme mi fa morire!", phonetic: "KUES-to ME-me mi fa mo-RI-re",
    glossary: { meme: "meme (se lee 'me-me')", "mi fa morire": "me mata de risa" },
    options: ["¡Este meme me mata de risa!", "Este mensaje es urgente", "Borra este archivo", "No entiendo nada"],
    optionNotes: [
      "¡Bien! 'Mi fa morire' = me mata de risa (y en Italia 'meme' se pronuncia 'me-me').",
      "Urgente es 'urgente'.",
      "Borrar es 'cancellare'.",
      "No entiendo es 'non capisco'."
    ],
    answer: 0, note: "'Mi fa morire dal ridere!' = me mata de risa."
  },
  {
    id: "S6_N1_3", week: "S6", subLevel: "N1", level: "N1", topic: "cotidiano", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "Cuando un italiano dice 'Che sbatti!' y 'Ho fatto una figuraccia!', significa:",
    speak: "Che sbatti! Ho fatto una figuraccia!", phonetic: "ke ZBAT-ti! ho FAT-to u-na fi-gu-RAT-cha",
    glossary: { sbatti: "flojera / hueva", figuraccia: "oso / papelón" },
    options: ["¡Qué flojera! / ¡Hice un oso!", "¡Qué energía! / ¡Qué éxito!", "¡Qué barato! / ¡Qué rico!", "¡Qué rápido! / ¡Qué fácil!"],
    optionNotes: [
      "¡Correcto! 'Sbatti' = hueva/flojera y 'figuraccia' = hacer el oso / pasar pena.",
      "Expresa fastidio y vergüenza, no éxito.",
      "No habla de precio ni comida.",
      "Es todo lo contrario."
    ],
    answer: 0, note: "'Che sbatti!' = qué flojera · 'Che figuraccia!' = qué oso."
  },
  {
    id: "S6_N1_4", week: "S6", subLevel: "N1", level: "N1", topic: "estudiantes", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "Un compañero te manda mensaje antes de clase: 'Mi passi gli appunti di ieri?'. ¿Qué te pide?",
    speak: "Mi passi gli appunti di ieri?", phonetic: "mi PAS-si li ap-PUN-ti di IE-ri",
    glossary: { appunti: "apuntes / notas de clase", ieri: "ayer" },
    options: ["Los apuntes de ayer", "Las fotocopias del libro", "El correo del profesor", "La clave del Wi-Fi"],
    optionNotes: [
      "¡Exacto! 'Gli appunti' = los apuntes.",
      "Fotocopias es 'fotocopie'.",
      "Correo es 'mail'.",
      "Contraseña es 'password'."
    ],
    answer: 0, note: "'Prendere appunti' = tomar apuntes."
  },
  {
    id: "S6_N1_5", week: "S6", subLevel: "N1", level: "N1", topic: "estudiantes", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Hoy deciden no entrar a clase para ir por un café ('saltarse la clase'):",
    speak: "Oggi saltiamo lezione!", phonetic: "OD-yi sal-TIA-mo let-TSIO-ne",
    glossary: { saltare: "saltarse", lezione: "clase" },
    options: ["Oggi saltiamo lezione!", "Oggi facciamo il ponte!", "Oggi bocciamo l'esame!", "Oggi studiamo in aula!"],
    optionNotes: [
      "¡Eso! 'Saltare lezione' = irse de pinta / saltarse la clase.",
      "'Fare il ponte' es hacer puente de días festivos.",
      "'Bocciare' es reprobar.",
      "'Studiare in aula' es estudiar en el salón."
    ],
    answer: 0, note: "'Lezione' = clase · 'Aula' = salón."
  },
  {
    id: "S6_N1_6", week: "S6", subLevel: "N1", level: "N1", topic: "estudiantes", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "En Italia los exámenes universitarios se califican del 18 al 30. Si alguien dice 'Ho preso trenta e lode!', ¿cómo le fue?",
    speak: "Ho preso trenta e lode!", phonetic: "ho PRE-zo TREN-ta e LO-de",
    glossary: { "trenta e lode": "30 con mención honorífica (calificación máxima)" },
    options: ["Sacó la calificación máxima con mención honorífica", "Reprobó por 18 puntos", "Le falta entregar un trabajo", "Apenas pasó de panzazo"],
    optionNotes: [
      "¡Bien! En las universidades italianas 18 es el mínimo aprobatorio y '30 e lode' es la perfección.",
      "Reprobar es 'essere bocciato'.",
      "No habla de trabajos pendientes.",
      "Pasar de panzazo sería 'passare con diciotto'."
    ],
    answer: 0, note: "Escala universitaria IT: 18 (mínimo) a 30 e lode (máximo)."
  },
  {
    id: "S6_N1_7", week: "S6", subLevel: "N1", level: "N1", topic: "cotidiano", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "Ves a dos conocidos en la esquina muy pegados y alguien susurra: 'Guarda, stanno limonando!'. ¿Qué hacen?",
    speak: "Guarda, stanno limonando!", phonetic: "GUAR-da, STAN-no li-mo-NAN-do",
    glossary: { limonare: "besarse apasionadamente / fajar" },
    options: ["Se están besando / fajando", "Están tomando limonada", "Están discutiendo", "Están estudiando"],
    optionNotes: [
      "¡Exacto! 'Limonare' es el verbo coloquial #1 para besarse/fajar.",
      "Limonada es 'limonata'.",
      "Discutir es 'litigare'.",
      "Estudiar es 'studiare'."
    ],
    answer: 0, note: "'Limonare' = besarse / fajar."
  },
  {
    id: "S6_N1_8", week: "S6", subLevel: "N1", level: "N1", topic: "estudiantes", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "Si tu compañero dice 'Ho un esame domani e devo sgobbare tutto il giorno', ¿qué va a hacer?",
    speak: "Devo sgobbare tutto il giorno!", phonetic: "DE-vo zgob-BA-re TUT-to il YOR-no",
    glossary: { esame: "examen", sgobbare: "machetear / estudiar durísimo" },
    options: ["Estudiar durísimo / machetear todo el día", "Dormir todo el día", "Irse de viaje", "Jugar videojuegos"],
    optionNotes: [
      "¡Correcto! 'Sgobbare' = matar estudiando / machetear.",
      "Dormir es 'dormire'.",
      "Viajar es 'viaggiare'.",
      "Jugar es 'giocare'."
    ],
    answer: 0, note: "'Sgobbare' = estudiar a tope."
  },
  {
    id: "S6_N1_9", week: "S6", subLevel: "N1", level: "N1", topic: "cotidiano", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Te cuentan un chisme increíble y reaccionas con asombro: '¡No te creo / en serio?!'",
    speak: "Ma dai, davvero?! Non ci credo!", phonetic: "ma DAI, dav-VE-ro?! non chi KRE-do",
    glossary: { davvero: "¿en serio? / de verdad" },
    options: ["Ma dai, davvero?!", "Che noia!", "A domani!", "Figurati!"],
    optionNotes: [
      "¡Eso! 'Ma dai, davvero?!' = ¡no manches, ¿en serio?!",
      "'Che noia' es qué aburrimiento.",
      "'A domani' es hasta mañana.",
      "'Figurati' es de nada."
    ],
    answer: 0, note: "'Davvero?' = ¿en serio?"
  },
  {
    id: "S6_N1_10", week: "S6", subLevel: "N1", level: "N1", topic: "estudiantes", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "El jueves es día festivo y la clase del viernes se cancela. Tus amigos celebran: 'Facciamo il ponte!'. ¿Qué significa?",
    speak: "Raga, facciamo il ponte!", phonetic: "RA-ga, fat-CHA-mo il PON-te",
    glossary: { "fare il ponte": "hacer puente (fin de semana largo)" },
    options: ["Hacemos puente / fin de semana largo", "Construimos un puente en clase", "Tenemos examen el viernes", "Vamos a cruzar el río"],
    optionNotes: [
      "¡Bien! Igual que en México/España, 'fare il ponte' es juntar un feriado con el fin de semana.",
      "No es ingeniería civil literal aquí.",
      "No hay examen.",
      "No habla de ríos."
    ],
    answer: 0, note: "'Fare il ponte' = hacer puente."
  },

  // =====================================================================
  // S6 · N2 (10 ejercicios: Situaciones sociales en uni, chat y chisme)
  // =====================================================================
  {
    id: "S6_N2_1", week: "S6", subLevel: "N2", level: "N2", topic: "cotidiano", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "En el chat alguien pregunta: 'Raga, chi spiffera tutto il gossip di ieri sera?'. ¿Qué pide?",
    speak: "Chi spiffera tutto il gossip?", phonetic: "ki SPIF-fe-ra TUT-to il GOS-sip",
    glossary: { spifferare: "soltar la sopa / chismear" },
    options: ["¿Quién suelta toda la sopa / cuenta todo el chisme de anoche?", "¿Quién paga la cena?", "¿Quién trae los apuntes?", "¿Quién limpia el salón?"],
    optionNotes: [
      "¡Exacto! 'Spifferare' es soltar un secreto o chisme.",
      "Pagar es 'pagare'.",
      "Apuntes es 'appunti'.",
      "Limpiar es 'pulire'."
    ],
    answer: 0, note: "'Spifferare' = soltar la sopa."
  },
  {
    id: "S6_N2_2", week: "S6", subLevel: "N2", level: "N2", topic: "estudiantes", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "Al salir del examen oral tu amigo sale cabizbajo y dice: 'Mi hanno bocciato...'. ¿Qué le pasó?",
    speak: "Mi hanno bocciato all'esame", phonetic: "mi AN-no bot-CHA-to al-le-ZA-me",
    glossary: { bocciare: "reprobar / suspender", promuovere: "aprobar" },
    options: ["Lo reprobaron en el examen", "Lo felicitaron por su nota", "Le dieron beca", "Se canceló el examen"],
    optionNotes: [
      "¡Bien! 'Bocciare' = reprobar (opuesto: 'promuovere' = aprobar).",
      "Felicitar es 'fare i complimenti'.",
      "Beca es 'borsa di studio'.",
      "Cancelar es 'annullare'."
    ],
    answer: 0, note: "Essere bocciato = reprobar · Essere promosso = aprobar."
  },
  {
    id: "S6_N2_3", week: "S6", subLevel: "N2", level: "N2", topic: "cotidiano", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Confundiste el nombre del profesor enfrente de toda la clase. Sales rojo de pena y dices:",
    speak: "Mamma mia, che figuraccia!", phonetic: "MAM-ma MI-a, ke fi-gu-RAT-cha",
    glossary: { figuraccia: "oso / papelón" },
    options: ["Mamma mia, che figuraccia!", "Mamma mia, che figata!", "Mamma mia, che buono!", "Mamma mia, figurati!"],
    optionNotes: [
      "¡Correcto! 'Che figuraccia!' (o 'Ho fatto una figura di merda' en confianza) = qué oso.",
      "'Che figata' es qué chingón.",
      "'Che buono' es qué rico.",
      "'Figurati' es de nada."
    ],
    answer: 0, note: "'Fare una figuraccia' = hacer el oso."
  },
  {
    id: "S6_N2_4", week: "S6", subLevel: "N2", level: "N2", topic: "cotidiano", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Tienes que ir hasta el otro lado de la ciudad solo para firmar un papel de 2 minutos. Expresas flojera:",
    speak: "Madonna, che sbatti!", phonetic: "ma-DON-na, ke ZBAT-ti",
    glossary: { sbatti: "flojera / fastidio / hueva" },
    options: ["Che sbatti!", "Che fortuna!", "Che gol!", "Che fame!"],
    optionNotes: [
      "¡Eso! 'Che sbatti!' (corto de 'sbattimento') = qué flojera / qué hueva tener que hacer eso.",
      "'Che fortuna' es qué suerte.",
      "'Che gol' es qué gol.",
      "'Che fame' es qué hambre."
    ],
    answer: 0, note: "'Non ho sbatti' = no tengo ganas / me da flojera."
  },
  {
    id: "S6_N2_5", week: "S6", subLevel: "N2", level: "N2", topic: "estudiantes", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Vas al comedor universitario a comer con tus compañeros ('comedor universitario' en Italia se llama):",
    speak: "Andiamo a mangiare in mensa?", phonetic: "an-DIA-mo a man-YA-re in MEN-sa",
    glossary: { mensa: "comedor universitario" },
    options: ["La mensa", "La cucina", "La piazza", "La borsa"],
    optionNotes: [
      "¡Exacto! 'La mensa' es el comedor estudiantil subsidiado en las universidades italianas.",
      "'Cucina' es la cocina de casa.",
      "'Piazza' es la plaza.",
      "'Borsa' es mochila/bolsa (o 'borsa di studio' = beca)."
    ],
    answer: 0, note: "'Andiamo in mensa!' = vamos al comedor de la uni."
  },
  {
    id: "S6_N2_6", week: "S6", subLevel: "N2", level: "N2", topic: "cotidiano", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "En el grupo alguien envía un sticker y otro responde: 'Sto morendo dal ridere, questo meme è geniale!'. Significa:",
    speak: "Sto morendo dal ridere!", phonetic: "sto mo-REN-do dal RI-de-re",
    glossary: { "dal ridere": "de la risa", geniale: "genial" },
    options: ["Me estoy muriendo de risa, este meme es genial", "Estoy muy enojado", "Tengo mucho sueño", "No entendí el chiste"],
    optionNotes: [
      "¡Bien! 'Sto morendo dal ridere' = me muero de risa.",
      "Enojado es 'arrabbiato'.",
      "Sueño es 'sonno'.",
      "Chiste es 'battuta / barzelletta'."
    ],
    answer: 0, note: "'Battuta' = broma / chiste corto."
  },
  {
    id: "S6_N2_7", week: "S6", subLevel: "N2", level: "N2", topic: "cotidiano", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "Si una amiga te dice: 'Acqua in bocca, non dirlo a nessuno!', ¿qué te está pidiendo?",
    speak: "Acqua in bocca, non dirlo a nessuno!", phonetic: "AK-kua in BOK-ka, non DIR-lo a nes-SU-no",
    glossary: { "acqua in bocca": "ni una palabra / boca cerrada (modismo)", nessuno: "nadie" },
    options: ["Que guardes el secreto y no se lo digas a nadie", "Que tomes más agua", "Que le cuentes a todos", "Que vayas al baño"],
    optionNotes: [
      "¡Crack! 'Acqua in bocca!' (literal: agua en la boca, para no poder hablar) = ¡ni una palabra!",
      "No es literal sobre tomar agua.",
      "Pide exactamente lo opuesto: 'non dirlo a nessuno'.",
      "No habla del baño."
    ],
    answer: 0, note: "'Acqua in bocca!' = secreto guardado / ni pío."
  },
  {
    id: "S6_N2_8", week: "S6", subLevel: "N2", level: "N2", topic: "estudiantes", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "El profesor habla muy rápido y le pides a tu compañero que te explique después de clase:",
    speak: "Non ho capito niente, me lo spieghi dopo?", phonetic: "non ho ka-PI-to NIEN-te, me lo SPIE-gi DO-po",
    glossary: { spiegare: "explicar" },
    options: ["Me lo spieghi dopo?", "Me lo mangi dopo?", "Me lo compri dopo?", "Me lo canti dopo?"],
    optionNotes: [
      "¡Correcto! 'Spiegare' = explicar ('Me lo spieghi?' = ¿me lo explicas?).",
      "'Mangi' es comes.",
      "'Compri' es compras.",
      "'Canti' es cantas."
    ],
    answer: 0, note: "Spiegare = explicar (ojo: 'spieghi' lleva H para sonar 'spie-gi' duro)."
  },
  {
    id: "S6_N2_9", week: "S6", subLevel: "N2", level: "N2", topic: "cotidiano", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "Cuando alguien bromea pesado y luego aclara: 'Dai, stavo scherzando!', ¿qué dice?",
    speak: "Dai, stavo scherzando!", phonetic: "DAI, STA-vo sker-TSAN-do",
    glossary: { scherzare: "bromear / cotorrear" },
    options: ["¡Ya, estaba bromeando!", "¡Ya, me voy enojado!", "¡Ya, tengo prisa!", "¡Ya, es verdad!"],
    optionNotes: [
      "¡Exacto! 'Scherzare' = bromear ('Stavo scherzando' = estaba bromeando / era cotorreo).",
      "No está enojado.",
      "No tiene prisa.",
      "Dice que era broma, no verdad."
    ],
    answer: 0, note: "'Scherzo!' = ¡broma! · 'Stavo scherzando' = estaba bromeando."
  },
  {
    id: "S6_N2_10", week: "S6", subLevel: "N2", level: "N2", topic: "estudiantes", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Deseas suerte a un compañero justo antes de entrar a su examen oral ('¡Mucha suerte!'):",
    speak: "In bocca al lupo per l'esame!", phonetic: "in BOK-ka al LU-po per le-ZA-me",
    options: ["In bocca al lupo!", "Buon appetito!", "Fa niente!", "Che sfiga!"],
    optionNotes: [
      "¡Bien! En Italia nunca digas 'Buona fortuna' antes de un examen (da mala suerte); siempre 'In bocca al lupo!'.",
      "'Buon appetito' es para comer.",
      "'Fa niente' es no pasa nada.",
      "'Che sfiga' es qué mala suerte."
    ],
    answer: 0, note: "Nunca digas 'Buona fortuna' antes de un examen; usa 'In bocca al lupo!'."
  },

  // =====================================================================
  // S6 · N3 (10 ejercicios: Oído, pronombres dobles me lo / te lo y mecánica)
  // =====================================================================
  {
    id: "S6_N3_1", week: "S6", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👂 Escucha el audio y elige la frase exacta que dijeron:",
    speak: "Ti devo raccontare un pettegolezzo!", phonetic: "ti DE-vo rak-kon-TA-re un pet-te-go-LET-tso",
    options: ["Ti devo raccontare un pettegolezzo!", "Mi passi gli appunti di ieri?", "Oggi saltiamo lezione!", "Andiamo a mangiare in mensa?"],
    optionNotes: [
      "¡Buen oído! Dijeron 'Ti devo raccontare un pettegolezzo!'.",
      "No pidió apuntes.",
      "No dijo 'saltiamo lezione'.",
      "No habló de la mensa."
    ],
    answer: 0, note: "Doble 't' y doble 'z' en 'pettegolezzo'."
  },
  {
    id: "S6_N3_2", week: "S6", subLevel: "N3", level: "N3", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Pronombre combinado: en español dices 'Me lo explicas', en italiano 'mi' cambia a 'me' delante de 'lo': '___ spieghi?'",
    speak: "Me lo spieghi dopo?", phonetic: "me lo SPIE-gi DO-po",
    options: ["Me lo", "Mi lo", "Lo mi", "Te lo"],
    optionNotes: [
      "¡Exacto! Mi + lo → 'Me lo' (y Ti + lo → 'Te lo').",
      "'Mi lo' no existe; 'mi' siempre se abre a 'me' antes de lo/la/li/le/ne.",
      "Orden incorrecto.",
      "'Te lo' significa 'te lo' (a ti), no 'me lo' (a mí)."
    ],
    answer: 0, note: "Mi + lo = Me lo · Ti + lo = Te lo · Ce + lo = Ce lo."
  },
  {
    id: "S6_N3_3", week: "S6", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "¿Cómo se pronuncia 'gli' en 'gli appunti' y 'spiegare' vs 'spieghi'?",
    speak: "Gli appunti e me lo spieghi", phonetic: "li ap-PUN-ti e me lo SPIE-gi",
    options: ["'gli' suena como LL suave ('li apunti') y 'ghi' suena duro ('spiegui')", "'gli' suena como G fuerte", "'spieghi' suena suave como Y", "La G es muda en ambas"],
    optionNotes: [
      "¡Crack! GLI = LL suave · GHI = GUI duro.",
      "No suena G fuerte.",
      "La H en 'spieghi' impide que suene suave.",
      "Ninguna G es muda."
    ],
    answer: 0, note: "GLI = LL · GHI = GUI."
  },
  {
    id: "S6_N3_4", week: "S6", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👂 Escucha el audio y marca la frase exacta:",
    speak: "Acqua in bocca, non dirlo a nessuno!", phonetic: "AK-kua in BOK-ka, non DIR-lo a nes-SU-no",
    options: ["Acqua in bocca, non dirlo a nessuno!", "Dai, stavo scherzando!", "Ho preso trenta e lode!", "Madonna, che sbatti!"],
    optionNotes: [
      "¡Exacto! Pidió guardar el secreto.",
      "No dijo 'stavo scherzando'.",
      "No habló de calificaciones.",
      "No dijo 'che sbatti'."
    ],
    answer: 0, note: "'Acqua' se escribe con CQ."
  },
  {
    id: "S6_N3_5", week: "S6", subLevel: "N3", level: "N3", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Estaban haciendo algo en pasado continuo ('stare' + gerundio): 'Estaban besándose' → '___ limonando!'",
    speak: "Stavano limonando!", phonetic: "STA-va-no li-mo-NAN-do",
    glossary: { stavano: "estaban (ellos)" },
    options: ["Stavano", "Stanno", "Stavo", "Stavamo"],
    optionNotes: [
      "¡Bien! Pasado continuo para 'ellos': 'Stavano + -ando/-endo'.",
      "'Stanno' es presente ('están').",
      "'Stavo' es 'yo estaba' ('Stavo scherzando').",
      "'Stavamo' es 'nosotros estábamos'."
    ],
    answer: 0, note: "Stavo (estaba) · Stava (estaba él/ella) · Stavano (estaban ellos)."
  },
  {
    id: "S6_N3_6", week: "S6", subLevel: "N3", level: "N3", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Quieres decir 'Te lo cuento mañana' usando el pronombre combinado 'te lo': '___ racconto domani.'",
    speak: "Te lo racconto domani", phonetic: "te lo rak-KON-to do-MA-ni",
    options: ["Te lo", "Ti lo", "Me lo", "Lo ti"],
    optionNotes: [
      "¡Correcto! Ti + lo = 'Te lo'.",
      "'Ti lo' no existe en italiano.",
      "'Me lo' es 'me lo' (a mí).",
      "Orden incorrecto."
    ],
    answer: 0, note: "'Te lo racconto domani' = te lo cuento mañana."
  },
  {
    id: "S6_N3_7", week: "S6", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👂 Escucha el audio y selecciona qué frase escuchaste:",
    speak: "Questo meme mi fa morire!", phonetic: "KUES-to ME-me mi fa mo-RI-re",
    options: ["Questo meme mi fa morire!", "Mi hanno bocciato all'esame", "Raga, facciamo il ponte!", "In bocca al lupo per l'esame!"],
    optionNotes: [
      "¡Buen oído! 'Questo meme mi fa morire!'.",
      "No habló de reprobar.",
      "No dijo 'facciamo il ponte'.",
      "No deseó suerte."
    ],
    answer: 0, note: "'Meme' en italiano se pronuncia tal cual se escribe: 'me-me'."
  },
  {
    id: "S6_N3_8", week: "S6", subLevel: "N3", level: "N3", topic: "estudiantes", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "¿Por qué 'un esame' (masculino) no lleva apóstrofo, mientras que 'un'aula' (femenino) sí lleva apóstrofo?",
    speak: "Un esame e un'aula", phonetic: "un e-ZA-me e u-NAU-la",
    options: ["Porque 'un'' con apóstrofo se usa solo ante sustantivos femeninos que empiezan con vocal", "Es opcional", "Porque 'esame' es plural", "'Aula' es masculino"],
    optionNotes: [
      "¡Exacto! Regla de oro de ortografía italiana: un amico (masc.) vs un'amica (fem.).",
      "No es opcional; es regla fija.",
      "'Esame' es singular (plural: 'esami').",
      "'Aula' es femenino."
    ],
    answer: 0, note: "Un esame (masc.) · Un'aula / un'amica (fem.)."
  },
  {
    id: "S6_N3_9", week: "S6", subLevel: "N3", level: "N3", topic: "verbos", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Para decir 'No se lo digas a nadie' (imperativo negativo con pronombre pegado): 'Non ___ a nessuno!'",
    speak: "Non dirlo a nessuno!", phonetic: "non DIR-lo a nes-SU-no",
    options: ["dirlo", "dici", "detto", "dite"],
    optionNotes: [
      "¡Eso! El imperativo negativo para 'tú' siempre usa el infinitivo: 'Non dire!' → 'Non dirlo!'.",
      "'Dici' es presente indicativo.",
      "'Detto' es participio pasado.",
      "'Dite' es plural (ustedes)."
    ],
    answer: 0, note: "Orden negativa a 'tú' = Non + infinitivo ('Non farlo!', 'Non dirlo!')."
  },
  {
    id: "S6_N3_10", week: "S6", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👂 Escucha el audio y elige la opción correcta:",
    speak: "Mi passi gli appunti di ieri?", phonetic: "mi PAS-si li ap-PUN-ti di IE-ri",
    options: ["Mi passi gli appunti di ieri?", "Che sbatti! Ho fatto una figuraccia!", "Guarda, stanno limonando!", "Dai, stavo scherzando!"],
    optionNotes: [
      "¡Muy bien! Pidió los apuntes de ayer.",
      "No dijo 'che sbatti'.",
      "No dijo 'stanno limonando'.",
      "No dijo 'stavo scherzando'."
    ],
    answer: 0, note: "'Mi passi...?' = ¿me pasas...?"
  },

  // =====================================================================
  // S6 · N4 (10 ejercicios: Armar oraciones de uni, chisme y memes)
  // =====================================================================
  {
    id: "S6_N4_1", week: "S6", subLevel: "N4", level: "N4", topic: "cotidiano", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#312e81"/><text x="18" y="46" font-size="26">🤫 💬 👀</text><text x="12" y="18" fill="#c7d2fe" font-size="11" font-weight="bold">CONTAR UN CHISME</text></svg>`,
    prompt: "Arma la frase: 'Te tengo que contar un chisme absurdo'",
    speak: "Ti devo raccontare un pettegolezzo assurdo", phonetic: "ti DE-vo rak-kon-TA-re un pet-te-go-LET-tso as-SUR-do",
    targetTokens: ["Ti", "devo", "raccontare", "un", "pettegolezzo", "assurdo"], extraTokens: ["devi", "mangiare"],
    options: ["Ti devo raccontare un pettegolezzo assurdo"], optionNotes: ["¡Perfecto!"], answer: 0, note: "'Ti devo raccontare...'."
  },
  {
    id: "S6_N4_2", week: "S6", subLevel: "N4", level: "N4", topic: "estudiantes", type: "sentence_builder", skill: "produccion", modes: ["normal"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#0f172a"/><text x="18" y="46" font-size="26">📓 ✍️ 🙏</text><text x="12" y="18" fill="#38bdf8" font-size="11" font-weight="bold">PEDIR LOS APUNTES</text></svg>`,
    prompt: "Arma la pregunta: '¿Me pasas los apuntes de ayer por favor?'",
    speak: "Mi passi gli appunti di ieri per favore", phonetic: "mi PAS-si li ap-PUN-ti di IE-ri per fa-VO-re",
    targetTokens: ["Mi", "passi", "gli", "appunti", "di", "ieri", "per", "favore"], extraTokens: ["i", "domani"],
    options: ["Mi passi gli appunti di ieri per favore"], optionNotes: ["¡Bien! 'Gli appunti' usa el artículo plural 'gli'."], answer: 0, note: "Plural de 'l'appunto' = 'gli appunti'."
  },
  {
    id: "S6_N4_3", week: "S6", subLevel: "N4", level: "N4", topic: "cotidiano", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#1e293b"/><text x="18" y="46" font-size="26">😂 📱 💀</text><text x="12" y="18" fill="#fbbf24" font-size="11" font-weight="bold">REACCIONAR A UN MEME</text></svg>`,
    prompt: "Arma la frase: '¡Este meme me mata de risa!'",
    speak: "Questo meme mi fa morire dal ridere", phonetic: "KUES-to ME-me mi fa mo-RI-re dal RI-de-re",
    targetTokens: ["Questo", "meme", "mi", "fa", "morire", "dal", "ridere"], extraTokens: ["piangere", "ti"],
    options: ["Questo meme mi fa morire dal ridere"], optionNotes: ["¡Eso!"], answer: 0, note: "'Mi fa morire dal ridere!'."
  },
  {
    id: "S6_N4_4", week: "S6", subLevel: "N4", level: "N4", topic: "estudiantes", type: "sentence_builder", skill: "produccion", modes: ["normal"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#064e3b"/><text x="18" y="46" font-size="26">☕ 🏃‍♂️ 🏫</text><text x="12" y="18" fill="#a7f3d0" font-size="11" font-weight="bold">IRSE DE PINTA</text></svg>`,
    prompt: "Arma la propuesta: 'Hoy nos saltamos clase y vamos al bar'",
    speak: "Oggi saltiamo lezione e andiamo al bar", phonetic: "OD-yi sal-TIA-mo let-TSIO-ne e an-DIA-mo al bar",
    targetTokens: ["Oggi", "saltiamo", "lezione", "e", "andiamo", "al", "bar"], extraTokens: ["bocciamo", "vado"],
    options: ["Oggi saltiamo lezione e andiamo al bar"], optionNotes: ["¡100% vida universitaria!"], answer: 0, note: "'Saltare lezione'."
  },
  {
    id: "S6_N4_5", week: "S6", subLevel: "N4", level: "N4", topic: "cotidiano", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#7f1d1d"/><text x="18" y="46" font-size="26">😳 🙈 🤦‍♂️</text><text x="12" y="18" fill="#fecaca" font-size="11" font-weight="bold">HACER EL OSO</text></svg>`,
    prompt: "Arma la frase: '¡Qué oso hice ayer enfrente del profesor!'",
    speak: "Che figuraccia ho fatto ieri davanti al professore", phonetic: "ke fi-gu-RAT-cha ho FAT-to IE-ri da-VAN-ti al pro-fes-SO-re",
    targetTokens: ["Che", "figuraccia", "ho", "fatto", "ieri", "davanti", "al", "professore"], extraTokens: ["figata", "dietro"],
    options: ["Che figuraccia ho fatto ieri davanti al professore"], optionNotes: ["¡Impecable!"], answer: 0, note: "'Fare una figuraccia'."
  },
  {
    id: "S6_N4_6", week: "S6", subLevel: "N4", level: "N4", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Quieres decir 'Te lo explico ahora' usando 'te lo': '___ spiego adesso.'",
    speak: "Te lo spiego adesso", phonetic: "te lo SPIE-go a-DES-so",
    options: ["Te lo", "Ti lo", "Me lo", "Lo te"],
    optionNotes: [
      "¡Exacto! 'Te lo spiego' = te lo explico.",
      "'Ti lo' no existe.",
      "'Me lo' sería 'me lo'.",
      "Orden incorrecto."
    ],
    answer: 0, note: "'Te lo spiego' = te lo explico."
  },
  {
    id: "S6_N4_7", week: "S6", subLevel: "N4", level: "N4", topic: "cotidiano", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "No tienes nada de ganas de ir a clase a las 8 AM: 'Non ho ___ di andare a lezione alle otto!'",
    speak: "Non ho sbatti di andare a lezione alle otto!", phonetic: "non HO ZBAT-ti di an-DA-re a let-TSIO-ne AL-le OT-to",
    options: ["sbatti", "fame", "sete", "fretta"],
    optionNotes: [
      "¡Bien! 'Non ho sbatti' = me da flojera / no tengo ganas.",
      "'Fame' es hambre.",
      "'Sete' es sed.",
      "'Fretta' es prisa."
    ],
    answer: 0, note: "'Non ho sbatti di...' = me da flojera..."
  },
  {
    id: "S6_N4_8", week: "S6", subLevel: "N4", level: "N4", topic: "cotidiano", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#1e293b"/><text x="18" y="46" font-size="26">🤐 💧 🙊</text><text x="12" y="18" fill="#38bdf8" font-size="11" font-weight="bold">GUARDAR EL SECRETO</text></svg>`,
    prompt: "Arma la frase: 'Boca cerrada, no se lo digas a nadie'",
    speak: "Acqua in bocca non dirlo a nessuno", phonetic: "AK-kua in BOK-ka non DIR-lo a nes-SU-no",
    targetTokens: ["Acqua", "in", "bocca", "non", "dirlo", "a", "nessuno"], extraTokens: ["tutti", "dici"],
    options: ["Acqua in bocca non dirlo a nessuno"], optionNotes: ["¡Exacto!"], answer: 0, note: "'Acqua in bocca!'."
  },
  {
    id: "S6_N4_9", week: "S6", subLevel: "N4", level: "N4", topic: "estudiantes", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Tu compañero entra a su examen y le dices: '___ al lupo!' (y él responde 'Crepi!'):",
    speak: "In bocca al lupo! Crepi!", phonetic: "in BOK-ka al LU-po! KRE-pi",
    options: ["In bocca", "Nella mano", "Sulla testa", "Dietro"],
    optionNotes: [
      "¡Correcto! 'In bocca al lupo!' (en la boca del lobo).",
      "No existe esa expresión.",
      "No existe esa expresión.",
      "No existe esa expresión."
    ],
    answer: 0, note: "Respuesta tradicional: 'Crepi il lupo!' o 'Viva il lupo!'."
  },
  {
    id: "S6_N4_10", week: "S6", subLevel: "N4", level: "N4", topic: "cotidiano", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Aclaras que solo estabas bromeando: 'Dai, ___ scherzando!'",
    speak: "Dai, stavo scherzando!", phonetic: "DAI, STA-vo sker-TSAN-do",
    options: ["stavo", "sono", "ho", "vado"],
    optionNotes: [
      "¡Eso! 'Stare + gerundio' en pasado: 'stavo scherzando'.",
      "No se usa 'essere' para el gerundio continuo.",
      "No se usa 'avere'.",
      "'Vado' es voy."
    ],
    answer: 0, note: "'Stavo scherzando!' = estaba bromeando."
  },

  // =====================================================================
  // S6 · N5 (10 ejercicios: Jefe de Semana 6 — Chisme, uni y jerga juvenil)
  // =====================================================================
  {
    id: "S6_N5_1", week: "S6", subLevel: "N5", level: "N5", topic: "cotidiano", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "👑 Reto S6: Traduce este mensaje de chat: 'Non ci posso credere, stavano limonando davanti all'aula ed è uscito il prof! Che figuraccia!'",
    speak: "Stavano limonando davanti all'aula ed è uscito il prof! Che figuraccia!", phonetic: "STA-va-no li-mo-NAN-do da-VAN-ti al-LAU-la ... ke fi-gu-RAT-cha!",
    options: ["¡No me la puedo creer, estaban fajando enfrente del salón y salió el profe! ¡Qué oso!", "¡No entiendo nada, estaban estudiando en el salón y llegó el director!", "¡Qué buena onda, estaban tomando limonada en la cafetería!", "¡Qué flojera, reprobaron el examen con el profe!"],
    optionNotes: [
      "¡Perfecto! Captaste el chisme completo con cada matiz.",
      "No estaban estudiando.",
      "No estaban tomando limonada.",
      "No habla de reprobar examen."
    ],
    answer: 0, note: "Dominas el italiano coloquial de grupo."
  },
  {
    id: "S6_N5_2", week: "S6", subLevel: "N5", level: "N5", topic: "estudiantes", type: "sentence_builder", skill: "produccion", modes: ["normal"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#312e81"/><text x="18" y="46" font-size="26">👑 📚 🤝</text><text x="12" y="18" fill="#e0e7ff" font-size="11" font-weight="bold">JEFE S6 · AYUDA EN CLASE</text></svg>`,
    prompt: "👑 Arma la frase: 'No entendí nada, ¿me lo explicas después con los apuntes?'",
    speak: "Non ho capito niente me lo spieghi dopo con gli appunti", phonetic: "non ho ka-PI-to NIEN-te me lo SPIE-gi DO-po kon li ap-PUN-ti",
    targetTokens: ["Non", "ho", "capito", "niente", "me", "lo", "spieghi", "dopo", "con", "gli", "appunti"], extraTokens: ["mi", "i"],
    options: ["Non ho capito niente me lo spieghi dopo con gli appunti"], optionNotes: ["¡Nivel B2 universitario!"], answer: 0, note: "Me lo spieghi + gli appunti."
  },
  {
    id: "S6_N5_3", week: "S6", subLevel: "N5", level: "N5", topic: "cotidiano", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "👑 Reto S6: Relaciona cada palabra coloquial con su significado real: 'pettegolezzo', 'sbatti', 'figuraccia', 'scherzare':",
    speak: "Pettegolezzo, sbatti, figuraccia, scherzare", phonetic: "pet-te-go-LET-tso, ZBAT-ti, fi-gu-RAT-cha, sker-TSA-re",
    options: ["Chisme · Flojera/hueva · Oso/papelón · Bromear", "Apuntes · Comedor · Examen · Aprobar", "Cigarro · Encendedor · Shot · Bailar", "Portero · Penal · Poste · Empate"],
    optionNotes: [
      "¡Crack! Las 4 palabras clave de convivencia juvenil.",
      "Esos son términos académicos.",
      "Esos son términos de fiesta.",
      "Esos son términos de fútbol."
    ],
    answer: 0, note: "Vocabulario real de plática entre amigos."
  },
  {
    id: "S6_N5_4", week: "S6", subLevel: "N5", level: "N5", topic: "estudiantes", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👑 Reto S6: Diferencia entre 'mensa', 'aula', 'appunti' y 'fare il ponte':",
    speak: "Mensa, aula, appunti, fare il ponte", phonetic: "MEN-sa, AU-la, ap-PUN-ti, FA-re il PON-te",
    options: ["Comedor uni · Salón · Apuntes · Fin de semana largo", "Biblioteca · Profesor · Beca · Reprobar", "Cafetería · Patio · Libro · Graduarse", "Oficina · Pasillo · Tarea · Estudiar"],
    optionNotes: [
      "¡Exacto! Ya te mueves como pez en el agua en cualquier campus italiano.",
      "No corresponde a biblioteca ni beca.",
      "No corresponde a patio ni libro.",
      "No corresponde a oficina ni pasillo."
    ],
    answer: 0, note: "Vida universitaria en Italia."
  },
  {
    id: "S6_N5_5", week: "S6", subLevel: "N5", level: "N5", topic: "cotidiano", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#064e3b"/><text x="18" y="46" font-size="26">🤫 📅 ☕</text><text x="12" y="18" fill="#a7f3d0" font-size="11" font-weight="bold">JEFE S6 · PROMESA DE CHISME</text></svg>`,
    prompt: "👑 Arma la frase: 'Te lo cuento mañana en el comedor, ¡boca cerrada!'",
    speak: "Te lo racconto domani in mensa acqua in bocca", phonetic: "te lo rak-KON-to do-MA-ni in MEN-sa AK-kua in BOK-ka",
    targetTokens: ["Te", "lo", "racconto", "domani", "in", "mensa", "acqua", "in", "bocca"], extraTokens: ["Ti", "ieri"],
    options: ["Te lo racconto domani in mensa acqua in bocca"], optionNotes: ["¡Impecable!"], answer: 0, note: "'Te lo racconto' + 'acqua in bocca'."
  },
  {
    id: "S6_N5_6", week: "S6", subLevel: "N5", level: "N5", topic: "gramatica", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👑 Reto S6: ¿Por qué se dice 'Me lo passi?' y 'Te lo dico', pero 'Non dirlo!'?",
    speak: "Me lo passi? Non dirlo!", phonetic: "me lo PAS-si? non DIR-lo!",
    options: ["Antes del verbo conjugado van separados ('me lo'), pero en infinitivo/imperativo van pegados al final ('dirlo')", "Es al azar", "'Me lo' es plural y 'dirlo' es singular", "No hay diferencia"],
    optionNotes: [
      "¡Bien! Regla de oro de los pronombres en italiano (igual que en español: 'me lo pasas' vs 'decirlo').",
      "Tiene la misma lógica exacta que el español.",
      "No depende de singular/plural.",
      "Sí cambia la posición."
    ],
    answer: 0, note: "En esto el italiano funciona exactamente igual que el español."
  },
  {
    id: "S6_N5_7", week: "S6", subLevel: "N5", level: "N5", topic: "estudiantes", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "👑 Reto S6: Alguien te pregunta 'Com'è andato l'esame?' y sacaste la máxima nota con mención:",
    speak: "Benissimo, ho preso trenta e lode!", phonetic: "be-NIS-si-mo, ho PRE-zo TREN-ta e LO-de",
    options: ["Benissimo, ho preso trenta e lode!", "Male, mi hanno bocciato!", "Boh, non ho sbatti!", "Che figuraccia, saltiamo lezione!"],
    optionNotes: [
      "¡Crack! 'Ho preso trenta e lode!' es el máximo orgullo universitario en Italia.",
      "Eso dice que reprobaste.",
      "Eso dice que te da flojera.",
      "Eso dice qué oso."
    ],
    answer: 0, note: "'Prendere un bel voto' = sacar buena calificación."
  },
  {
    id: "S6_N5_8", week: "S6", subLevel: "N5", level: "N5", topic: "cotidiano", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#1e293b"/><text x="18" y="46" font-size="26">😜 ✌️ 😄</text><text x="12" y="18" fill="#38bdf8" font-size="11" font-weight="bold">JEFE S6 · ERA BROMA</text></svg>`,
    prompt: "👑 Arma la frase: '¡Ya tranquilo, estaba bromeando, no te enojes!'",
    speak: "Dai tranquillo stavo scherzando non arrabbiarti", phonetic: "DAI tran-KUIL-lo STA-vo sker-TSAN-do non ar-rab-BIAR-ti",
    glossary: { arrabbiarsi: "enojarse" },
    targetTokens: ["Dai", "tranquillo", "stavo", "scherzando", "non", "arrabbiarti"], extraTokens: ["sono", "piangendo"],
    options: ["Dai tranquillo stavo scherzando non arrabbiarti"], optionNotes: ["¡Brutal!"], answer: 0, note: "'Non arrabbiarti!' = no te enojes."
  },
  {
    id: "S6_N5_9", week: "S6", subLevel: "N5", level: "N5", topic: "cotidiano", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "👑 Reto S6: Si un amigo dice 'Che sbatti dover sgobbare tutto il weekend mentre gli altri fanno il ponte!', ¿de qué se queja?",
    speak: "Che sbatti dover sgobbare tutto il weekend!", phonetic: "ke ZBAT-ti do-VER zgob-BA-re TUT-to il wi-KEND",
    options: ["Qué flojera tener que machetear todo el fin de semana mientras los demás hacen puente", "Qué emoción estudiar en la biblioteca", "Qué divertido ir de fiesta el viernes", "Qué fácil estuvo el examen"],
    optionNotes: [
      "¡Exacto! Combinaste 3 expresiones reales ('sbatti', 'sgobbare', 'fare il ponte').",
      "No está emocionado.",
      "Él no va de fiesta, tiene que estudiar.",
      "Todavía no hace el examen."
    ],
    answer: 0, note: "Comprensión nativa al 100%."
  },
  {
    id: "S6_N5_10", week: "S6", subLevel: "N5", level: "N5", topic: "cotidiano", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "👑 Cierre S6: Reaccionas al chisme y al meme del grupo como todo un local:",
    speak: "Questo meme mi fa morire, ma il pettegolezzo di ieri è assurdo!", phonetic: "KUES-to ME-me mi fa mo-RI-re, ma il pet-te-go-LET-tso di IE-ri è as-SUR-do",
    options: ["Questo meme mi fa morire, ma il pettegolezzo di ieri è assurdo!", "Questo burro mi fa dormire, ma l'accendino di ieri è largo!", "Questo rigore mi fa mangiare, ma la mensa di ieri è scarica!", "Questo conto mi fa correre, ma il ponte di ieri è bocciato!"],
    optionNotes: [
      "¡Semana 6 dominada al 100%! Ya entiendes el humor, chisme y jerga estudiantil.",
      "Mezcla falsos amigos sin sentido.",
      "Mezcla fútbol y comida sin sentido.",
      "Mezcla palabras aleatorias."
    ],
    answer: 0, note: "¡Listo para la Semana 7 (Partículas comodín: Ci y Ne)!"
  }
];
