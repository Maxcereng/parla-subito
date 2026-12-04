/* =====================================================================
   js/weeks/s2.js — Semana 2: Ubicación, tiempo y essere/avere (50 únicos)
   Distribución: 10 en N1, 10 en N2, 10 en N3, 10 en N4, 10 en N5
   ===================================================================== */

export const S2_ITEMS = [
  // =====================================================================
  // S2 · N1 (10 ejercicios: Vocabulario clave y oído directo)
  // =====================================================================
  {
    id: "S2_N1_1", week: "S2", subLevel: "N1", level: "N1", topic: "direcciones", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Estás en un bar y preguntas rápido dónde está el baño: 'Scusa, ___ il bagno?'",
    speak: "Scusa, dov'è il bagno?", phonetic: "SKU-za, do-VÈ il BA-ño",
    glossary: { "il bagno": "el baño", "dov'è": "¿dónde está?" },
    options: ["dov'è", "quanto è", "chi è", "cos'è"],
    optionNotes: [
      "¡Exacto! 'Dove + è' se contrae siempre a 'dov'è' (¿dónde está?).",
      "'Quanto è' pregunta precio, no ubicación.",
      "'Chi è' significa '¿quién es?'.",
      "'Cos'è' significa '¿qué es?'."
    ],
    answer: 0, note: "'Dove + è' → 'dov'è'."
  },
  {
    id: "S2_N1_2", week: "S2", subLevel: "N1", level: "N1", topic: "tiempo", type: "mcq", skill: "comprension", modes: ["normal", "cancha"],
    prompt: "Tu amigo te escribe: 'Giochi oggi o domani?'. ¿Qué te está preguntando?",
    speak: "Giochi oggi o domani?", phonetic: "YO-ki OD-yi o do-MA-ni",
    glossary: { giochi: "¿juegas?", oggi: "hoy", domani: "mañana" },
    options: ["¿Juegas hoy o mañana?", "¿Jugaste ayer?", "¿Siempre juegas?", "¿Nunca juegas?"],
    optionNotes: [
      "¡Bien! 'Oggi' = hoy, 'domani' = mañana.",
      "Ayer se dice 'ieri'.",
      "Siempre se dice 'sempre'.",
      "Nunca se dice 'mai'."
    ],
    answer: 0, note: "Oggi = hoy, ieri = ayer, domani = mañana."
  },
  {
    id: "S2_N1_3", week: "S2", subLevel: "N1", level: "N1", topic: "verbos", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Te presentas con el verbo 'essere' (ser/estar): 'Io ___ messicano.'",
    speak: "Io sono messicano", phonetic: "IO SO-no mes-si-KA-no",
    glossary: { sono: "soy / estoy", messicano: "mexicano" },
    options: ["sono", "ho", "sei", "siamo"],
    optionNotes: [
      "¡Correcto! 'Io sono' = yo soy / yo estoy.",
      "'Ho' es 'yo tengo' (del verbo avere).",
      "'Sei' es 'tú eres / estás'.",
      "'Siamo' es 'nosotros somos / estamos'."
    ],
    answer: 0, note: "'Sono' sirve para 'yo soy' y 'ellos son'."
  },
  {
    id: "S2_N1_4", week: "S2", subLevel: "N1", level: "N1", topic: "verbos", type: "mcq", skill: "produccion", modes: ["normal", "cancha"],
    prompt: "Completa con 'avere' (tener): 'Noi ___ una partita stasera.'",
    speak: "Noi abbiamo una partita stasera", phonetic: "noi ab-BIA-mo u-na par-TI-ta sta-SE-ra",
    glossary: { abbiamo: "tenemos", partita: "partido" },
    options: ["abbiamo", "siamo", "hanno", "avete"],
    optionNotes: [
      "¡Eso! Nosotros tenemos = 'noi abbiamo' (ojo con la doble 'b').",
      "'Siamo' significa 'somos/estamos'.",
      "'Hanno' es 'ellos tienen'.",
      "'Avete' es 'ustedes tienen'."
    ],
    answer: 0, note: "Io ho, tu hai, lui ha, noi abbiamo."
  },
  {
    id: "S2_N1_5", week: "S2", subLevel: "N1", level: "N1", topic: "lugares", type: "mcq", skill: "comprension", modes: ["normal", "cancha"],
    prompt: "Te mandan ubicación y dicen: 'Siamo già qui!'. ¿Dónde están?",
    speak: "Siamo già qui!", phonetic: "SIA-mo YA KUI",
    glossary: { siamo: "estamos", già: "ya", "qui / qua": "aquí / acá" },
    options: ["Ya están aquí", "Ya se fueron", "Están muy lejos", "Llegan mañana"],
    optionNotes: [
      "¡Exacto! 'Già' = ya, 'qui' = aquí.",
      "Ya se fueron sería 'sono già andati via'.",
      "Lejos se dice 'lontano'.",
      "Mañana es 'domani'."
    ],
    answer: 0, note: "'Qui' y 'qua' significan exactamente lo mismo: aquí."
  },
  {
    id: "S2_N1_6", week: "S2", subLevel: "N1", level: "N1", topic: "tiempo", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "Preguntas 'Che ore sono?' y te responden 'È mezzanotte!'. ¿Qué hora es?",
    speak: "È mezzanotte!", phonetic: "è med-dza-NOT-te",
    glossary: { "che ore sono": "¿qué hora es?", mezzanotte: "medianoche (12 AM)" },
    options: ["Es medianoche (12:00 AM)", "Es mediodía (12:00 PM)", "Son las dos de la tarde", "Es temprano"],
    optionNotes: [
      "¡Bien! 'Mezzanotte' = medianoche.",
      "Mediodía se dice 'mezzogiorno'.",
      "Las dos se dice 'sono le due'.",
      "Temprano se dice 'presto'."
    ],
    answer: 0, note: "Mezzogiorno = mediodía · Mezzanotte = medianoche."
  },
  {
    id: "S2_N1_7", week: "S2", subLevel: "N1", level: "N1", topic: "direcciones", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "Pides indicaciones para llegar a la estación y te dicen: 'Vai sempre dritto, poi a sinistra'. ¿Hacia dónde vas?",
    speak: "Sempre dritto, poi a sinistra", phonetic: "SEM-pre DRIT-to, poi a si-NIS-tra",
    glossary: { dritto: "derecho / recto", poi: "luego", sinistra: "izquierda" },
    options: ["Todo derecho y luego a la izquierda", "Todo derecho y luego a la derecha", "Da vuelta atrás", "Cruza a la derecha"],
    optionNotes: [
      "¡Correcto! 'Dritto' = derecho/recto y 'sinistra' = izquierda.",
      "Derecha se dice 'destra'.",
      "Atrás se dice 'indietro'.",
      "Derecha es 'destra', no 'sinistra'."
    ],
    answer: 0, note: "Dritto = derecho · Sinistra = izquierda · Destra = derecha."
  },
  {
    id: "S2_N1_8", week: "S2", subLevel: "N1", level: "N1", topic: "verbos", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Tienes sed después de correr y dices 'Tengo sed' (en italiano se dice 'tener sed' con avere):",
    speak: "Ho molta sete!", phonetic: "ho MOL-ta SE-te",
    glossary: { ho: "tengo", sete: "sed", fame: "hambre" },
    options: ["Ho sete!", "Sono sete!", "Ho sonno!", "Ho freddo!"],
    optionNotes: [
      "¡Exacto! Igual que en español, se usa 'avere': 'Ho sete' (tengo sed), 'Ho fame' (tengo hambre).",
      "No se usa 'essere' (sono).",
      "'Ho sonno' significa tengo sueño.",
      "'Ho freddo' significa tengo frío."
    ],
    answer: 0, note: "Ho fame (hambre), ho sete (sed), ho sonno (sueño), ho fretta (prisa)."
  },
  {
    id: "S2_N1_9", week: "S2", subLevel: "N1", level: "N1", topic: "tiempo", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "Si tu amigo dice 'Ieri sera sono uscito con Marco', ¿cuándo salió?",
    speak: "Ieri sera sono uscito", phonetic: "IE-ri SE-ra SO-no u-SHI-to",
    glossary: { ieri: "ayer", sera: "tarde-noche" },
    options: ["Ayer por la noche", "Hoy por la mañana", "Mañana en la noche", "Ahora mismo"],
    optionNotes: [
      "¡Bien! 'Ieri sera' = ayer en la noche / anoche.",
      "Hoy por la mañana es 'stamattina'.",
      "Mañana en la noche es 'domani sera'.",
      "Ahora mismo es 'adesso'."
    ],
    answer: 0, note: "Ieri sera = anoche · Stasera = esta noche · Domani sera = mañana en la noche."
  },
  {
    id: "S2_N1_10", week: "S2", subLevel: "N1", level: "N1", topic: "lugares", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "El bar está 'vicino alla stazione'. ¿Dónde queda respecto a la estación?",
    speak: "È vicino alla stazione", phonetic: "è vi-CHI-no al-la stat-TSIO-ne",
    glossary: { vicino: "cerca", lontano: "lejos" },
    options: ["Cerca de la estación", "Muy lejos de la estación", "Adentro del tren", "En otra ciudad"],
    optionNotes: [
      "¡Correcto! 'Vicino' = cerca (opuesto: 'lontano' = lejos).",
      "Lejos es 'lontano'.",
      "Adentro es 'dentro'.",
      "Ciudad es 'città'."
    ],
    answer: 0, note: "Vicino a = cerca de · Lontano da = lejos de."
  },

  // =====================================================================
  // S2 · N2 (10 ejercicios: Contexto social y respuestas reales)
  // =====================================================================
  {
    id: "S2_N2_1", week: "S2", subLevel: "N2", level: "N2", topic: "tiempo", type: "mcq", skill: "produccion", modes: ["normal", "cancha"],
    prompt: "Quieres asegurarles a tus amigos que nunca faltas a jugar: 'Non manco ___ alla partita.'",
    speak: "Non manco mai alla partita", phonetic: "non MAN-ko MAI al-la par-TI-ta",
    glossary: { "non ... mai": "nunca", mancare: "faltar" },
    options: ["mai", "sempre", "ieri", "già"],
    optionNotes: [
      "¡Exacto! En italiano la doble negación es obligatoria: 'Non + verbo + mai'.",
      "'Sempre' significa siempre.",
      "'Ieri' significa ayer.",
      "'Già' significa ya."
    ],
    answer: 0, note: "Nunca = 'Non + verbo + mai'."
  },
  {
    id: "S2_N2_2", week: "S2", subLevel: "N2", level: "N2", topic: "verbos", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Llevas prisa porque ya empezó el partido y les dices a tus amigos:",
    speak: "Dai raga, ho fretta!", phonetic: "DAI RA-ga, ho FRET-ta",
    glossary: { fretta: "prisa" },
    options: ["Ho fretta!", "Sono fretta!", "Ho fame!", "Ho ragione!"],
    optionNotes: [
      "¡Eso! 'Avere fretta' = tener prisa ('Ho fretta!').",
      "No se usa 'sono' con 'fretta'.",
      "'Ho fame' significa tengo hambre.",
      "'Ho ragione' significa tengo razón."
    ],
    answer: 0, note: "'Ho fretta!' = llevo prisa."
  },
  {
    id: "S2_N2_3", week: "S2", subLevel: "N2", level: "N2", topic: "direcciones", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "Llamas a tu amigo afuera del club y te dice: 'Siamo qui davanti, all'entrata!'. ¿Dónde están?",
    speak: "Siamo qui davanti, all'entrata!", phonetic: "SIA-mo KUI da-VAN-ti, al-len-TRA-ta",
    glossary: { davanti: "enfrente / adelante", entrata: "entrada" },
    options: ["Aquí enfrente, en la entrada", "Atrás en el estacionamiento", "Adentro en la barra", "En la esquina opuesta"],
    optionNotes: [
      "¡Bien! 'Davanti' = enfrente/delante, 'entrata' = entrada.",
      "Atrás es 'dietro'.",
      "Adentro es 'dentro'.",
      "Esquina es 'angolo'."
    ],
    answer: 0, note: "Davanti = enfrente · Dietro = atrás · Dentro = adentro · Fuori = afuera."
  },
  {
    id: "S2_N2_4", week: "S2", subLevel: "N2", level: "N2", topic: "tiempo", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Te preguntan cuándo empiezan las clases o el torneo y respondes 'La próxima semana':",
    speak: "La settimana prossima", phonetic: "la set-ti-MA-na PROS-si-ma",
    glossary: { settimana: "semana", prossima: "próxima / siguiente" },
    options: ["La settimana prossima", "La settimana scorsa", "Stamattina presto", "Ieri pomeriggio"],
    optionNotes: [
      "¡Correcto! 'Prossima' = próxima.",
      "'Scorsa' significa pasada ('la semana pasada').",
      "'Stamattina' es esta mañana.",
      "'Ieri pomeriggio' es ayer por la tarde."
    ],
    answer: 0, note: "Prossima = próxima · Scorsa = pasada."
  },
  {
    id: "S2_N2_5", week: "S2", subLevel: "N2", level: "N2", topic: "verbos", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "En una discusión de fútbol tu amigo te dice: 'Hai ragione tu!'. ¿Qué está admitiendo?",
    speak: "Sì dai, hai ragione tu!", phonetic: "SÌ DAI, hai ra-YO-ne TU",
    glossary: { "avere ragione": "tener razón", "avere torto": "estar equivocado" },
    options: ["Que tú tienes razón", "Que estás equivocado", "Que tienes prisa", "Que tienes sueño"],
    optionNotes: [
      "¡Exacto! 'Avere ragione' = tener razón (opuesto: 'avere torto').",
      "Estar equivocado es 'avere torto'.",
      "Tener prisa es 'avere fretta'.",
      "Tener sueño es 'avere sonno'."
    ],
    answer: 0, note: "'Hai ragione!' = tienes razón."
  },
  {
    id: "S2_N2_6", week: "S2", subLevel: "N2", level: "N2", topic: "tiempo", type: "mcq", skill: "comprension", modes: ["normal", "cancha"],
    prompt: "El partido empieza 'alle otto e mezza' (20:30). Llegas a las 20:15 y dices 'Sono in anticipo!'. Significa:",
    speak: "Sono in anticipo!", phonetic: "SO-no in an-TI-chi-po",
    glossary: { "in anticipo": "temprano / con anticipación", "in ritardo": "tarde / retrasado" },
    options: ["Llegué temprano / antes de tiempo", "Llegué tarde", "Llegué justo a la hora", "No voy a llegar"],
    optionNotes: [
      "¡Bien! 'In anticipo' = temprano / antes de hora.",
      "Tarde es 'in ritardo'.",
      "Justo a tiempo es 'in orario / puntuale'.",
      "No voy a llegar es 'non arrivo'."
    ],
    answer: 0, note: "In anticipo (temprano) · In orario (puntual) · In ritardo (tarde)."
  },
  {
    id: "S2_N2_7", week: "S2", subLevel: "N2", level: "N2", topic: "verbos", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Preguntas a tus amigos si ya tienen los boletos del concierto: 'Raga, ___ già i biglietti?'",
    speak: "Raga, avete già i biglietti?", phonetic: "RA-ga, a-VE-te YA i bi-LIET-ti",
    glossary: { avete: "¿tienen (ustedes)?", biglietti: "boletos / entradas" },
    options: ["avete", "siete", "abbiamo", "hanno"],
    optionNotes: [
      "¡Eso! Ustedes tienen = 'voi avete'.",
      "'Siete' es 'ustedes son/están'.",
      "'Abbiamo' es 'nosotros tenemos'.",
      "'Hanno' es 'ellos tienen'."
    ],
    answer: 0, note: "Voi avete = ustedes tienen · Voi siete = ustedes son/están."
  },
  {
    id: "S2_N2_8", week: "S2", subLevel: "N2", level: "N2", topic: "lugares", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "En el restaurante preguntas si hay lugar afuera: 'C'è un tavolo libero fuori?'. ¿Qué pides?",
    speak: "C'è un tavolo libero fuori?", phonetic: "chè un TA-vo-lo LI-be-ro FUO-ri",
    glossary: { "c'è": "¿hay?", tavolo: "mesa", fuori: "afuera / terraza" },
    options: ["Si hay una mesa libre afuera", "Si el baño está libre", "Si ya cerraron la cocina", "Si aceptan tarjeta"],
    optionNotes: [
      "¡Correcto! 'C'è' = hay (singular), 'fuori' = afuera.",
      "Baño es 'bagno'.",
      "Cocina es 'cucina'.",
      "Tarjeta es 'carta'."
    ],
    answer: 0, note: "'C'è...' = hay (1 cosa) · 'Ci sono...' = hay (varias cosas)."
  },
  {
    id: "S2_N2_9", week: "S2", subLevel: "N2", level: "N2", topic: "tiempo", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Quieres decir 'Ahora mismo no puedo, mejor al rato': '___ non posso, meglio dopo.'",
    speak: "Adesso non posso, meglio dopo", phonetic: "a-DES-so non POS-so, ME-lio DO-po",
    glossary: { adesso: "ahora / ahorita", meglio: "mejor" },
    options: ["Adesso", "Ieri", "Domani", "Sempre"],
    optionNotes: [
      "¡Exacto! 'Adesso' (o 'ora') = ahora / ahorita.",
      "'Ieri' es ayer.",
      "'Domani' es mañana.",
      "'Sempre' es siempre."
    ],
    answer: 0, note: "'Adesso' y 'ora' significan ambos 'ahora'."
  },
  {
    id: "S2_N2_10", week: "S2", subLevel: "N2", level: "N2", topic: "verbos", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "Si tus amigos dicen 'Non abbiamo più birra in frigo!', ¿qué pasó?",
    speak: "Non abbiamo più birra!", phonetic: "non ab-BIA-mo PIÙ BIR-ra",
    glossary: { "non ... più": "ya no", frigo: "refrigerador / refri" },
    options: ["Ya no tienen cerveza en el refri", "Tienen demasiada cerveza", "Compraron más cerveza", "La cerveza está caliente"],
    optionNotes: [
      "¡Bien! 'Non + verbo + più' = ya no.",
      "Demasiada sería 'troppa'.",
      "Compraron sería 'abbiamo comprato'.",
      "Caliente sería 'calda'."
    ],
    answer: 0, note: "'Non ... più' = ya no (ej. 'Non ho più soldi' = ya no tengo dinero)."
  },

  // =====================================================================
  // S2 · N3 (10 ejercicios: Oído, conjugación essere/avere y mecánica)
  // =====================================================================
  {
    id: "S2_N3_1", week: "S2", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👂 Escucha el audio y elige exactamente qué frase dijeron:",
    speak: "Scusa, dov'è il bagno?", phonetic: "SKU-za, do-VÈ il BA-ño",
    glossary: { bagno: "baño" },
    options: ["Scusa, dov'è il bagno?", "Scusa, quanto costa?", "Siamo già qui!", "Ho molta sete!"],
    optionNotes: [
      "¡Buen oído! Dijeron 'Scusa, dov'è il bagno?'.",
      "No preguntó precio.",
      "No dijo 'siamo già qui'.",
      "No dijo 'ho molta sete'."
    ],
    answer: 0, note: "'GN' en 'bagno' suena exactamente como Ñ."
  },
  {
    id: "S2_N3_2", week: "S2", subLevel: "N3", level: "N3", topic: "verbos", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Completa la tabla rápida de 'essere' (ellos son/están): 'Loro ___ italiani.'",
    speak: "Loro sono italiani", phonetic: "LO-ro SO-no i-ta-LIA-ni",
    glossary: { loro: "ellos / ellas" },
    options: ["sono", "siamo", "siete", "è"],
    optionNotes: [
      "¡Exacto! 'Io sono' y 'Loro sono' usan la misma forma.",
      "'Siamo' es 'nosotros somos'.",
      "'Siete' es 'ustedes son'.",
      "'È' (con acento) es 'él/ella es'."
    ],
    answer: 0, note: "Essere: io sono, tu sei, lui/lei è, noi siamo, voi siete, loro sono."
  },
  {
    id: "S2_N3_3", week: "S2", subLevel: "N3", level: "N3", topic: "verbos", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Completa la tabla de 'avere' (ellos tienen): 'I ragazzi ___ il pallone.'",
    speak: "I ragazzi hanno il pallone", phonetic: "i ra-GAT-tsi AN-no il pal-LO-ne",
    glossary: { ragazzi: "chavos", pallone: "balón" },
    options: ["hanno", "anno", "sono", "abbiamo"],
    optionNotes: [
      "¡Correcto! 'Hanno' (con H muda) significa 'tienen'.",
      "'Anno' (sin H) significa 'año' (calendario).",
      "'Sono' es 'son/están'.",
      "'Abbiamo' es 'tenemos'."
    ],
    answer: 0, note: "La H en 'ho, hai, ha, hanno' es muda pero distingue el verbo 'tener' de otras palabras."
  },
  {
    id: "S2_N3_4", week: "S2", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👂 Escucha el audio y marca la frase exacta:",
    speak: "Non manco mai alla partita", phonetic: "non MAN-ko MAI al-la par-TI-ta",
    glossary: { mai: "nunca" },
    options: ["Non manco mai alla partita", "Giochi oggi o domani?", "Siamo qui davanti!", "La settimana prossima"],
    optionNotes: [
      "¡Exacto! 'Non manco mai alla partita'.",
      "No preguntó hoy o mañana.",
      "No dijo 'davanti'.",
      "No mencionó la próxima semana."
    ],
    answer: 0, note: "Doble negación: 'Non + verbo + mai'."
  },
  {
    id: "S2_N3_5", week: "S2", subLevel: "N3", level: "N3", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "¿Cuál es la diferencia escrita entre 'e' (y) y 'è' (es/está)?",
    speak: "Marco è alto e veloce", phonetic: "MAR-ko È AL-to e ve-LO-che",
    glossary: { e: "y", è: "es / está" },
    options: ["'è' lleva acento grave y significa es/está; 'e' sin acento significa 'y'", "Significan lo mismo", "'e' significa es/está y 'è' significa 'y'", "Ninguna lleva acento"],
    optionNotes: [
      "¡Bien! Ese acento cambia por completo la función en la oración.",
      "No significan lo mismo.",
      "Están al revés.",
      "El verbo 'essere' en 3a persona siempre lleva tilde ('è')."
    ],
    answer: 0, note: "e = y · è = es / está."
  },
  {
    id: "S2_N3_6", week: "S2", subLevel: "N3", level: "N3", topic: "lugares", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Quieres decir 'Hay muchos amigos en la fiesta' (plural): '___ tanti amici alla festa.'",
    speak: "Ci sono tanti amici alla festa", phonetic: "chi SO-no TAN-ti a-MI-chi",
    glossary: { "ci sono": "hay (plural)", tanti: "muchos" },
    options: ["Ci sono", "C'è", "Hanno", "Abbiamo"],
    optionNotes: [
      "¡Eso! Como 'tanti amici' es plural, se usa 'Ci sono'.",
      "'C'è' es solo para singular ('C'è un amico').",
      "'Hanno' es 'tienen'.",
      "'Abbiamo' es 'tenemos'."
    ],
    answer: 0, note: "Singular = 'C'è' · Plural = 'Ci sono'."
  },
  {
    id: "S2_N3_7", week: "S2", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👂 Escucha el audio y selecciona qué frase acaban de decir:",
    speak: "Vai sempre dritto, poi a sinistra", phonetic: "VAI SEM-pre DRIT-to, poi a si-NIS-tra",
    options: ["Vai sempre dritto, poi a sinistra", "È vicino alla stazione", "C'è un tavolo libero fuori?", "Adesso non posso"],
    optionNotes: [
      "¡Muy bien! Indicaciones claras: recto y luego a la izquierda.",
      "No mencionó la estación.",
      "No preguntó por una mesa.",
      "No dijo 'adesso non posso'."
    ],
    answer: 0, note: "'Dritto' lleva doble 't'."
  },
  {
    id: "S2_N3_8", week: "S2", subLevel: "N3", level: "N3", topic: "tiempo", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Para decir 'A la 1:00' se dice 'All'una', pero para 'A las 8:00' se dice:",
    speak: "Ci vediamo alle otto", phonetic: "chi ve-DIA-mo AL-le OT-to",
    glossary: { "alle otto": "a las ocho" },
    options: ["Alle otto", "All'otto", "Alla otto", "Al otto"],
    optionNotes: [
      "¡Correcto! Todas las horas de las 2 a las 12 usan plural femenino: 'alle due, alle otto, alle dieci'.",
      "'All'' solo se usa con 'una' ('all'una').",
      "'Alla' es singular.",
      "'Al' es masculino singular."
    ],
    answer: 0, note: "All'una (a la 1) · Alle due/tre/otto... (a las 2/3/8...)."
  },
  {
    id: "S2_N3_9", week: "S2", subLevel: "N3", level: "N3", topic: "verbos", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "¿Cómo preguntas '¿Tienes tiempo hoy?' de forma directa a un amigo?",
    speak: "Hai tempo oggi?", phonetic: "HAI TEM-po OD-yi",
    glossary: { hai: "¿tienes?", tempo: "tiempo" },
    options: ["Hai tempo oggi?", "Sei tempo oggi?", "Abbiamo tempo oggi?", "Hanno tempo oggi?"],
    optionNotes: [
      "¡Exacto! 'Tu hai' = tú tienes.",
      "'Tu sei' es 'tú eres'.",
      "'Noi abbiamo' es 'nosotros tenemos'.",
      "'Loro hanno' es 'ellos tienen'."
    ],
    answer: 0, note: "Hai tempo? = ¿tienes tiempo?"
  },
  {
    id: "S2_N3_10", week: "S2", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👂 Escucha el audio y elige la respuesta exacta:",
    speak: "Non abbiamo più birra in frigo!", phonetic: "non ab-BIA-mo PIÙ BIR-ra in FRI-go",
    options: ["Non abbiamo più birra in frigo!", "Noi abbiamo una partita stasera", "Hai ragione tu!", "Sono in anticipo!"],
    optionNotes: [
      "¡Buen oído! Emergencia cervecera detectada.",
      "No habló del partido.",
      "No dijo 'hai ragione'.",
      "No dijo 'in anticipo'."
    ],
    answer: 0, note: "'Non ... più' = ya no."
  },

  // =====================================================================
  // S2 · N4 (10 ejercicios: Armar oraciones y conjugar essere/avere)
  // =====================================================================
  {
    id: "S2_N4_1", week: "S2", subLevel: "N4", level: "N4", topic: "verbos", type: "sentence_builder", skill: "produccion", modes: ["normal", "cancha"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#064e3b"/><circle cx="70" cy="42" r="8" fill="#ffffff"><animate attributeName="cx" values="70;165;70" dur="2.2s" repeatCount="indefinite"/></circle><text x="12" y="18" fill="#a7f3d0" font-size="11" font-weight="bold">⚽ NOI + AVERE</text></svg>`,
    prompt: "Arma y conjuga 'avere': 'Nosotros tenemos un partido esta noche'",
    speak: "Noi abbiamo una partita stasera", phonetic: "noi ab-BIA-mo u-na par-TI-ta sta-SE-ra",
    glossary: { partita: "partido", stasera: "esta noche" },
    targetTokens: ["Noi", "abbiamo", "una", "partita", "stasera"], extraTokens: ["siamo", "hanno"],
    options: ["Noi abbiamo una partita stasera"], optionNotes: ["¡Exacto! Nosotros tenemos = 'Noi abbiamo'."], answer: 0, note: "Noi abbiamo = tenemos."
  },
  {
    id: "S2_N4_2", week: "S2", subLevel: "N4", level: "N4", topic: "direcciones", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#1e293b"/><text x="18" y="46" font-size="26">🚻 ❓ 🍻</text><text x="12" y="18" fill="#38bdf8" font-size="11" font-weight="bold">UBICAR EL BAÑO EN EL BAR</text></svg>`,
    prompt: "Arma la pregunta: 'Disculpa, ¿dónde está el baño aquí?'",
    speak: "Scusa dov'è il bagno qui", phonetic: "SKU-za do-VÈ il BA-ño KUI",
    targetTokens: ["Scusa", "dov'è", "il", "bagno", "qui"], extraTokens: ["quanto", "sono"],
    options: ["Scusa dov'è il bagno qui"], optionNotes: ["¡Bien! 'Dov'è' = ¿dónde está?."], answer: 0, note: "'Dov'è il bagno?'."
  },
  {
    id: "S2_N4_3", week: "S2", subLevel: "N4", level: "N4", topic: "verbos", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#1e1b4b"/><text x="18" y="46" font-size="26">🇲🇽 🙋‍♂️ 🇮🇹</text><text x="12" y="18" fill="#c7d2fe" font-size="11" font-weight="bold">IO + ESSERE</text></svg>`,
    prompt: "Arma y conjuga 'essere': 'Yo soy mexicano y estoy aquí'",
    speak: "Io sono messicano e sono qui", phonetic: "IO SO-no mes-si-KA-no e SO-no KUI",
    targetTokens: ["Io", "sono", "messicano", "e", "sono", "qui"], extraTokens: ["sei", "ho"],
    options: ["Io sono messicano e sono qui"], optionNotes: ["¡Eso! 'Sono' sirve tanto para 'soy' como para 'estoy'."], answer: 0, note: "En italiano 'essere' cubre ser y estar."
  },
  {
    id: "S2_N4_4", week: "S2", subLevel: "N4", level: "N4", topic: "tiempo", type: "sentence_builder", skill: "produccion", modes: ["normal", "cancha"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#0f172a"/><text x="18" y="46" font-size="26">⏰ 8️⃣ ⚽</text><text x="12" y="18" fill="#34d399" font-size="11" font-weight="bold">HORA DEL PARTIDO</text></svg>`,
    prompt: "Arma la frase: 'Nos vemos hoy a las ocho en la cancha'",
    speak: "Ci vediamo oggi alle otto al campo", phonetic: "chi ve-DIA-mo OD-yi AL-le OT-to al KAM-po",
    glossary: { campo: "cancha" },
    targetTokens: ["Ci", "vediamo", "oggi", "alle", "otto", "al", "campo"], extraTokens: ["ieri", "all'"],
    options: ["Ci vediamo oggi alle otto al campo"], optionNotes: ["¡Perfecto! 'Alle otto' = a las ocho."], answer: 0, note: "'Al campo' = en la cancha."
  },
  {
    id: "S2_N4_5", week: "S2", subLevel: "N4", level: "N4", topic: "verbos", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#312e81"/><text x="18" y="46" font-size="26">🏃‍♂️ 💨 ⌚</text><text x="12" y="18" fill="#e0e7ff" font-size="11" font-weight="bold">LLEVAR PRISA</text></svg>`,
    prompt: "Arma la frase: 'Perdón, ahorita llevo mucha prisa'",
    speak: "Scusa adesso ho molta fretta", phonetic: "SKU-za a-DES-so ho MOL-ta FRET-ta",
    targetTokens: ["Scusa", "adesso", "ho", "molta", "fretta"], extraTokens: ["sono", "ieri"],
    options: ["Scusa adesso ho molta fretta"], optionNotes: ["¡Correcto! 'Ho molta fretta' = tengo mucha prisa."], answer: 0, note: "'Adesso' = ahorita."
  },
  {
    id: "S2_N4_6", week: "S2", subLevel: "N4", level: "N4", topic: "lugares", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Quieres preguntar si hay una mesa libre afuera: '___ un tavolo libero fuori?'",
    speak: "C'è un tavolo libero fuori?", phonetic: "chè un TA-vo-lo LI-be-ro FUO-ri",
    options: ["C'è", "Ci sono", "Hanno", "Siamo"],
    optionNotes: [
      "¡Exacto! 'Un tavolo' es singular, así que va 'C'è'.",
      "'Ci sono' se usa solo cuando hay varias cosas (plural).",
      "'Hanno' significa tienen.",
      "'Siamo' significa somos/estamos."
    ],
    answer: 0, note: "C'è (singular) vs Ci sono (plural)."
  },
  {
    id: "S2_N4_7", week: "S2", subLevel: "N4", level: "N4", topic: "tiempo", type: "mcq", skill: "produccion", modes: ["normal", "cancha"],
    prompt: "Completa la doble negación: 'Nosotros nunca llegamos tarde' → 'Noi ___ arriviamo ___ in ritardo.'",
    speak: "Noi non arriviamo mai in ritardo", phonetic: "noi non ar-ri-VIA-mo MAI in ri-TAR-do",
    options: ["non / mai", "mai / non", "non / sempre", "già / mai"],
    optionNotes: [
      "¡Bien! Siempre va 'non' antes del verbo y 'mai' después.",
      "El orden está invertido.",
      "'Non ... sempre' significa 'no siempre'.",
      "Falta el 'non' obligatorio."
    ],
    answer: 0, note: "Sujeto + non + verbo + mai."
  },
  {
    id: "S2_N4_8", week: "S2", subLevel: "N4", level: "N4", topic: "direcciones", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#1e293b"/><text x="18" y="46" font-size="26">📍 🚪 👥</text><text x="12" y="18" fill="#fbbf24" font-size="11" font-weight="bold">AVISAR DÓNDE ESTÁN</text></svg>`,
    prompt: "Arma la frase: 'Ya estamos aquí enfrente, en la entrada'",
    speak: "Siamo già qui davanti all'entrata", phonetic: "SIA-mo YA KUI da-VAN-ti al-len-TRA-ta",
    targetTokens: ["Siamo", "già", "qui", "davanti", "all'entrata"], extraTokens: ["Abbiamo", "dietro"],
    options: ["Siamo già qui davanti all'entrata"], optionNotes: ["¡Impecable!"], answer: 0, note: "'Siamo già qui' = ya estamos aquí."
  },
  {
    id: "S2_N4_9", week: "S2", subLevel: "N4", level: "N4", topic: "verbos", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Preguntas a un grupo de amigos: '¿Ustedes son de Milán?' → 'Voi ___ di Milano?'",
    speak: "Voi siete di Milano?", phonetic: "VOI SIE-te di mi-LA-no",
    options: ["siete", "avete", "siamo", "sono"],
    optionNotes: [
      "¡Correcto! 'Voi siete' = ustedes son.",
      "'Voi avete' es 'ustedes tienen'.",
      "'Noi siamo' es 'nosotros somos'.",
      "'Loro sono' es 'ellos son'."
    ],
    answer: 0, note: "Voi siete = ustedes son / están."
  },
  {
    id: "S2_N4_10", week: "S2", subLevel: "N4", level: "N4", topic: "tiempo", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Quieres decir 'Ya no tengo efectivo': 'Non ___ ___ contanti.'",
    speak: "Non ho più contanti", phonetic: "non HO PIÙ kon-TAN-ti",
    glossary: { contanti: "efectivo" },
    options: ["ho / più", "sono / più", "ho / mai", "hai / più"],
    optionNotes: [
      "¡Exacto! 'Non ho più...' = ya no tengo...",
      "'Sono' es soy/estoy.",
      "'Non ho mai' sería 'nunca tengo'.",
      "'Hai' es 'tú tienes'."
    ],
    answer: 0, note: "'Non ho più...' = ya no tengo..."
  },

  // =====================================================================
  // S2 · N5 (10 ejercicios: Jefe de Semana 2 — Reto integrador)
  // =====================================================================
  {
    id: "S2_N5_1", week: "S2", subLevel: "N5", level: "N5", topic: "verbos", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👑 Reto S2: ¿En cuál de estas frases se usa ESSERE (y no AVERE) en italiano?",
    speak: "Sono in ritardo e ho fretta!", phonetic: "SO-no in ri-TAR-do e ho FRET-ta",
    options: ["Estar retrasado ('Sono in ritardo')", "Tener hambre ('Ho fame')", "Tener razón ('Ho ragione')", "Tener prisa ('Ho fretta')"],
    optionNotes: [
      "¡Exacto! Estar retrasado o temprano usa 'essere' ('Sono in ritardo / in anticipo').",
      "Hambre usa 'avere' ('Ho fame').",
      "Razón usa 'avere' ('Ho ragione').",
      "Prisa usa 'avere' ('Ho fretta')."
    ],
    answer: 0, note: "Sono in ritardo (estoy retrasado) vs Ho fretta (tengo prisa)."
  },
  {
    id: "S2_N5_2", week: "S2", subLevel: "N5", level: "N5", topic: "direcciones", type: "sentence_builder", skill: "produccion", modes: ["normal"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#312e81"/><text x="18" y="46" font-size="26">👑 🧭 ⬅️</text><text x="12" y="18" fill="#e0e7ff" font-size="11" font-weight="bold">JEFE S2 · INDICACIONES</text></svg>`,
    prompt: "👑 Arma la indicación completa: 'Ve todo derecho y luego a la izquierda cerca de la estación'",
    speak: "Vai sempre dritto poi a sinistra vicino alla stazione", phonetic: "VAI SEM-pre DRIT-to poi a si-NIS-tra vi-CHI-no al-la stat-TSIO-ne",
    targetTokens: ["Vai", "sempre", "dritto", "poi", "a", "sinistra", "vicino", "alla", "stazione"], extraTokens: ["destra", "lontano"],
    options: ["Vai sempre dritto poi a sinistra vicino alla stazione"], optionNotes: ["¡Brutal! Navegas cualquier ciudad italiana."], answer: 0, note: "Dirección fluida completa."
  },
  {
    id: "S2_N5_3", week: "S2", subLevel: "N5", level: "N5", topic: "lugares", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "👑 Reto S2: Diferencia entre 'C'è un problema' y 'Ci sono due problemi':",
    speak: "C'è un problema, anzi ci sono due problemi", phonetic: "chè un prob-LE-ma, chi SO-no DU-e prob-LE-mi",
    options: ["'C'è' es singular (hay 1) y 'Ci sono' es plural (hay 2 o más)", "Ambos son singular", "'C'è' es pasado y 'Ci sono' es futuro", "No hay diferencia"],
    optionNotes: [
      "¡Bien! Concordancia exacta entre singular y plural.",
      "No, 'ci sono' es plural.",
      "Ambos están en presente.",
      "Sí cambia según la cantidad."
    ],
    answer: 0, note: "C'è (1) · Ci sono (2+)."
  },
  {
    id: "S2_N5_4", week: "S2", subLevel: "N5", level: "N5", topic: "tiempo", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👑 Reto S2: Ordena cronológicamente: 'ieri sera', 'stamattina', 'stasera', 'domani':",
    speak: "Ieri sera, stamattina, stasera, domani", phonetic: "IE-ri SE-ra, sta-mat-TI-na, sta-SE-ra, do-MA-ni",
    options: ["Anoche → Esta mañana → Esta noche → Mañana", "Mañana → Anoche → Hoy → Ayer", "Esta noche → Anoche → Mañana → Hoy", "Ayer → Mañana → Hoy → Anoche"],
    optionNotes: [
      "¡Perfecto! Línea del tiempo dominada.",
      "El orden no es cronológico.",
      "Está desordenado.",
      "Está desordenado."
    ],
    answer: 0, note: "Ieri sera → Stamattina → Stasera → Domani."
  },
  {
    id: "S2_N5_5", week: "S2", subLevel: "N5", level: "N5", topic: "verbos", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#064e3b"/><text x="18" y="46" font-size="26">🍻 🚫 ❄️</text><text x="12" y="18" fill="#a7f3d0" font-size="11" font-weight="bold">JEFE S2 · EMERGENCIA EN EL REFRI</text></svg>`,
    prompt: "👑 Arma la frase: 'Chavos, ya no tenemos cerveza en el refri'",
    speak: "Raga non abbiamo più birra in frigo", phonetic: "RA-ga non ab-BIA-mo PIÙ BIR-ra in FRI-go",
    targetTokens: ["Raga", "non", "abbiamo", "più", "birra", "in", "frigo"], extraTokens: ["siamo", "mai"],
    options: ["Raga non abbiamo più birra in frigo"], optionNotes: ["¡Exacto! 'Non abbiamo più...'."], answer: 0, note: "'Non ... più' = ya no."
  },
  {
    id: "S2_N5_6", week: "S2", subLevel: "N5", level: "N5", topic: "gramatica", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👑 Reto S2: En 'Loro hanno venti anni' vs 'L'anno prossimo', ¿por qué una lleva H y la otra no?",
    speak: "Hanno vent'anni l'anno prossimo", phonetic: "AN-no ven-TAN-ni LAN-no PROS-si-mo",
    options: ["'Hanno' es el verbo tener (ellos tienen); 'anno' es el sustantivo año", "Es un error ortográfico", "'Hanno' es singular y 'anno' es plural", "Suenan diferente"],
    optionNotes: [
      "¡Crack! Suenan idéntico ('anno'), pero la H distingue 'tienen' de 'año'.",
      "No es error, es ortografía oficial.",
      "No es singular/plural.",
      "Se pronuncian exactamente igual."
    ],
    answer: 0, note: "En italiano la edad también se dice con 'avere': 'Ho 23 anni'."
  },
  {
    id: "S2_N5_7", week: "S2", subLevel: "N5", level: "N5", topic: "tiempo", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "👑 Reto S2: Quedan de verse a medianoche enfrente del club. ¿Cómo lo dices?",
    speak: "Ci vediamo a mezzanotte davanti al locale", phonetic: "a med-dza-NOT-te da-VAN-ti al lo-KA-le",
    options: ["Ci vediamo a mezzanotte davanti al locale", "Ci vediamo alle mezzanotte dietro al locale", "Ci vediamo a mezzogiorno dentro al locale", "Ci vediamo ieri sera fuori"],
    optionNotes: [
      "¡Exacto! Con 'mezzanotte' y 'mezzogiorno' se usa 'a' (no 'alle').",
      "'Alle mezzanotte' es incorrecto y 'dietro' es atrás.",
      "'Mezzogiorno' es mediodía (12 PM).",
      "'Ieri sera' es anoche."
    ],
    answer: 0, note: "A mezzanotte / A mezzogiorno (sin artículo)."
  },
  {
    id: "S2_N5_8", week: "S2", subLevel: "N5", level: "N5", topic: "verbos", type: "sentence_builder", skill: "produccion", modes: ["normal"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#1e293b"/><text x="18" y="46" font-size="26">⚽ 🙌 ✅</text><text x="12" y="18" fill="#38bdf8" font-size="11" font-weight="bold">JEFE S2 · COMPROMISO</text></svg>`,
    prompt: "👑 Arma la frase: 'Tienes razón, nunca falto al partido'",
    speak: "Hai ragione non manco mai alla partita", phonetic: "HAI ra-YO-ne non MAN-ko MAI al-la par-TI-ta",
    targetTokens: ["Hai", "ragione", "non", "manco", "mai", "alla", "partita"], extraTokens: ["Sei", "sempre"],
    options: ["Hai ragione non manco mai alla partita"], optionNotes: ["¡Impecable!"], answer: 0, note: "Avere ragione + doble negación."
  },
  {
    id: "S2_N5_9", week: "S2", subLevel: "N5", level: "N5", topic: "lugares", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "👑 Reto S2: Te preguntan 'Siete già dentro o siete ancora fuori?'. ¿Qué quieren saber?",
    speak: "Siete già dentro o ancora fuori?", phonetic: "SIE-te YA DEN-tro o an-KO-ra FUO-ri",
    glossary: { ancora: "todavía" },
    options: ["¿Ya están adentro o siguen afuera?", "¿Ya pagaron o siguen comiendo?", "¿Son de aquí o de fuera?", "¿Vienen hoy o mañana?"],
    optionNotes: [
      "¡Bien! 'Dentro' = adentro, 'ancora fuori' = todavía afuera.",
      "No habla de pagar ni comer.",
      "No pregunta origen.",
      "No pregunta qué día vienen."
    ],
    answer: 0, note: "'Ancora' = todavía / aún (falso amigo: no significa 'ahora')."
  },
  {
    id: "S2_N5_10", week: "S2", subLevel: "N5", level: "N5", topic: "verbos", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "👑 Cierre S2: Respondes completo: 'Ya estamos aquí enfrente, pero tenemos mucha sed':",
    speak: "Siamo già qui davanti, ma abbiamo molta sete!", phonetic: "SIA-mo YA KUI da-VAN-ti, ma ab-BIA-mo MOL-ta SE-te",
    options: ["Siamo già qui davanti, ma abbiamo molta sete!", "Abbiamo già qui davanti, ma siamo molta sete!", "Siete già qui dietro, ma hanno molta fame!", "Sono già lì, ma sei molta fretta!"],
    optionNotes: [
      "¡Semana 2 dominada al 100%! 'Siamo' (estar) + 'abbiamo' (tener) en su sitio exacto.",
      "Invirtió 'essere' y 'avere'.",
      "Cambia a 'ustedes' y 'ellos'.",
      "Mezcla personas gramaticales."
    ],
    answer: 0, note: "¡Listo para la Semana 3!"
  }
];
