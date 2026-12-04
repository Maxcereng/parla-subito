/* =====================================================================
   js/weeks/s3.js — Semana 3: Verbos clave, modales, conectores y
                      falsos amigos (50 ejercicios únicos)
   Distribución: 10 en N1, 10 en N2, 10 en N3, 10 en N4, 10 en N5
   ===================================================================== */

export const S3_ITEMS = [
  // =====================================================================
  // S3 · N1 (10 ejercicios: Verbos esenciales y falsos amigos directos)
  // =====================================================================
  {
    id: "S3_N1_1", week: "S3", subLevel: "N1", level: "N1", topic: "verbos", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Quieres decir 'Voy al bar, ¿vienes?' usando el verbo 'andare': '___ al bar, vieni?'",
    speak: "Vado al bar, vieni?", phonetic: "VA-do al bar, VIE-ni",
    glossary: { vado: "voy", vieni: "¿vienes?" },
    options: ["Vado", "Ando", "Vai", "Vanno"],
    optionNotes: [
      "¡Exacto! 'Andare' es irregular en singular: io vado, tu vai, lui va.",
      "'Ando' no existe en presente en italiano.",
      "'Vai' es 'tú vas'.",
      "'Vanno' es 'ellos van'."
    ],
    answer: 0, note: "Andare: io vado, tu vai, lui va, noi andiamo, voi andate, loro vanno."
  },
  {
    id: "S3_N1_2", week: "S3", subLevel: "N1", level: "N1", topic: "falsos_amigos", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "En el desayuno te dicen 'Passami il burro'. ¿Qué te están pidiendo?",
    speak: "Passami il burro, per favore", phonetic: "PAS-sa-mi il BUR-ro",
    glossary: { passami: "pásame", burro: "mantequilla" },
    options: ["La mantequilla", "Un burro", "El aceite", "La sal"],
    optionNotes: [
      "¡Bien! Clásico falso amigo: 'burro' en italiano es mantequilla.",
      "El animal burro se dice 'asino'.",
      "El aceite se dice 'olio'.",
      "La sal se dice 'sale'."
    ],
    answer: 0, note: "'Burro' = mantequilla."
  },
  {
    id: "S3_N1_3", week: "S3", subLevel: "N1", level: "N1", topic: "conectores", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Pides un café espresso sin azúcar: 'Un caffè ___ zucchero, per favore.'",
    speak: "Un caffè senza zucchero, per favore", phonetic: "un kaf-FÈ SEN-tsa TSUK-ke-ro",
    glossary: { senza: "sin", zucchero: "azúcar" },
    options: ["senza", "con", "anche", "più"],
    optionNotes: [
      "¡Correcto! 'Senza' = sin.",
      "'Con' significa con.",
      "'Anche' significa también.",
      "'Più' significa más."
    ],
    answer: 0, note: "Senza = sin · Con = con · Anche = también."
  },
  {
    id: "S3_N1_4", week: "S3", subLevel: "N1", level: "N1", topic: "verbos", type: "mcq", skill: "produccion", modes: ["normal", "cancha"],
    prompt: "Te preguntan a qué hora empieza el torneo y no sabes ('sapere'):",
    speak: "Boh, non lo so!", phonetic: "BOH, non lo SO",
    glossary: { "non lo so": "no lo sé", boh: "ni idea" },
    options: ["Non lo so", "Non posso", "Non voglio", "Non vedo"],
    optionNotes: [
      "¡Eso! Del verbo 'sapere' (saber): 'io so' = yo sé.",
      "'Non posso' es no puedo (potere).",
      "'Non voglio' es no quiero (volere).",
      "'Non vedo' es no veo (vedere)."
    ],
    answer: 0, note: "Sapere: io so, tu sai, lui sa, noi sappiamo."
  },
  {
    id: "S3_N1_5", week: "S3", subLevel: "N1", level: "N1", topic: "verbos", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Tu amigo pide otra ronda y tú dices 'Quiero otra cerveza' (volere): '___ un'altra birra.'",
    speak: "Voglio un'altra birra", phonetic: "VO-lio u-NAL-tra BIR-ra",
    glossary: { voglio: "quiero", "un'altra": "otra" },
    options: ["Voglio", "Posso", "Devo", "Faccio"],
    optionNotes: [
      "¡Exacto! 'Volere' (querer): io voglio, tu vuoi, lui vuole.",
      "'Posso' es yo puedo.",
      "'Devo' es yo debo / tengo que.",
      "'Faccio' es yo hago."
    ],
    answer: 0, note: "Volere: io voglio, tu vuoi, lui vuole, noi vogliamo."
  },
  {
    id: "S3_N1_6", week: "S3", subLevel: "N1", level: "N1", topic: "verbos", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "Un amigo pregunta: 'Mangiamo una pizza insieme?'. ¿Qué propone?",
    speak: "Mangiamo una pizza insieme?", phonetic: "man-YA-mo u-na PIT-tsa in-SIE-me",
    glossary: { mangiamo: "comemos / comamos", insieme: "juntos" },
    options: ["¿Comemos una pizza juntos?", "¿Pedimos la cuenta?", "¿Vamos al estadio?", "¿Compramos agua?"],
    optionNotes: [
      "¡Bien! 'Mangiare' = comer, 'insieme' = juntos.",
      "Pedir la cuenta es 'chiedere il conto'.",
      "Ir al estadio es 'andare allo stadio'.",
      "Comprar agua es 'comprare acqua'."
    ],
    answer: 0, note: "'Insieme' = juntos."
  },
  {
    id: "S3_N1_7", week: "S3", subLevel: "N1", level: "N1", topic: "falsos_amigos", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "En la tienda te pruebas una sudadera y dices: 'È troppo larga'. ¿Cómo te queda?",
    speak: "Questa felpa è troppo larga", phonetic: "KUES-ta FEL-pa è TROP-po LAR-ga",
    glossary: { troppo: "demasiado", larga: "ancha / holgada" },
    options: ["Demasiado ancha / holgada", "Demasiado larga de altura", "Muy apretada", "Muy corta"],
    optionNotes: [
      "¡Correcto! 'Largo' en italiano significa ancho (largo de longitud es 'lungo').",
      "Largo de longitud es 'lungo'.",
      "Apretada es 'stretta'.",
      "Corta es 'corta'."
    ],
    answer: 0, note: "Largo = ancho · Lungo = largo (longitud)."
  },
  {
    id: "S3_N1_8", week: "S3", subLevel: "N1", level: "N1", topic: "conectores", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Tu amigo pide una cerveza y tú dices '¡Yo también!': '___ io!'",
    speak: "Anch'io!", phonetic: "an-KI-o",
    glossary: { "anche + io": "yo también" },
    options: ["Anch'io!", "Senza io!", "Ma io!", "Perché io!"],
    optionNotes: [
      "¡Eso! 'Anche + io' se contrae siempre a 'Anch'io!'.",
      "'Senza io' no existe.",
      "'Ma io' significa 'pero yo'.",
      "'Perché io' significa 'por qué yo'."
    ],
    answer: 0, note: "'Anche' = también ('Anch'io!' = yo también)."
  },
  {
    id: "S3_N1_9", week: "S3", subLevel: "N1", level: "N1", topic: "verbos", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Preguntas al grupo '¿Qué hacemos hoy?' con el verbo 'fare': 'Che ___ oggi?'",
    speak: "Che facciamo oggi?", phonetic: "ke fat-CHA-mo OD-yi",
    glossary: { facciamo: "hacemos" },
    options: ["facciamo", "faremo", "siamo", "diciamo"],
    optionNotes: [
      "¡Exacto! 'Fare': io faccio, tu fai, lui fa, noi facciamo.",
      "'Faremo' es futuro ('haremos').",
      "'Siamo' es 'somos'.",
      "'Diciamo' es 'decimos'."
    ],
    answer: 0, note: "Fare = hacer."
  },
  {
    id: "S3_N1_10", week: "S3", subLevel: "N1", level: "N1", topic: "falsos_amigos", type: "mcq", skill: "comprension", modes: ["normal", "cancha"],
    prompt: "Al terminar el entrenamiento te dicen 'Prendi la tua roba'. ¿Qué agarras?",
    speak: "Dai, prendi la tua roba", phonetic: "DAI, PREN-di la TU-a RO-ba",
    glossary: { prendi: "agarra / toma", roba: "cosas / pertenencias" },
    options: ["Tus cosas / pertenencias", "Solo tu ropa", "Tu balón", "Tu bebida"],
    optionNotes: [
      "¡Bien! 'Roba' = cosas en general (mochila, llaves, celular, ropa).",
      "Ropa específicamente se dice 'vestiti'.",
      "Balón es 'pallone'.",
      "Bebida es 'bibita / drink'."
    ],
    answer: 0, note: "'Roba' = cosas en general."
  },

  // =====================================================================
  // S3 · N2 (10 ejercicios: Contexto social con modales y conectores)
  // =====================================================================
  {
    id: "S3_N2_1", week: "S3", subLevel: "N2", level: "N2", topic: "verbos", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Pides permiso o preguntas si puedes pasar/sentarte usando 'potere': 'Scusa, ___ sedermi qui?'",
    speak: "Scusa, posso sedermi qui?", phonetic: "SKU-za, POS-so se-DER-mi KUI",
    glossary: { posso: "¿puedo?", sedermi: "sentarme" },
    options: ["posso", "voglio", "devo", "so"],
    optionNotes: [
      "¡Correcto! 'Potere' (poder): io posso, tu puoi, lui può, noi possiamo.",
      "'Voglio' es quiero.",
      "'Devo' es debo/tengo que.",
      "'So' es sé."
    ],
    answer: 0, note: "Posso...? = ¿Puedo...?"
  },
  {
    id: "S3_N2_2", week: "S3", subLevel: "N2", level: "N2", topic: "verbos", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Tienes que estudiar para mañana y avisas que te tienes que ir ('dovere'): 'Scusate raga, ___ andare.'",
    speak: "Scusate raga, devo andare", phonetic: "sku-ZA-te RA-ga, DE-vo an-DA-re",
    glossary: { devo: "debo / tengo que" },
    options: ["devo", "posso", "so", "faccio"],
    optionNotes: [
      "¡Exacto! 'Dovere' (deber / tener que): io devo, tu devi, lui deve, noi dobbiamo.",
      "'Posso' es puedo.",
      "'So' es sé.",
      "'Faccio' es hago."
    ],
    answer: 0, note: "'Devo andare' = me tengo que ir."
  },
  {
    id: "S3_N2_3", week: "S3", subLevel: "N2", level: "N2", topic: "conectores", type: "mcq", skill: "comprension", modes: ["normal", "noche"],
    prompt: "Tu amigo dice: 'Vorrei venire, però domani ho lezione presto'. ¿Qué significa 'però'?",
    speak: "Vorrei venire, però domani ho lezione", phonetic: "vor-REI ve-NI-re, pe-RÒ do-MA-ni ho let-TSIO-ne",
    glossary: { vorrei: "quisiera / me gustaría", però: "pero / sin embargo" },
    options: ["Pero / sin embargo", "Por eso", "Además", "Porque"],
    optionNotes: [
      "¡Bien! En italiano hablado 'però' y 'ma' se usan muchísimo para decir 'pero'.",
      "Por eso es 'perciò / quindi'.",
      "Además es 'inoltre'.",
      "Porque es 'perché'."
    ],
    answer: 0, note: "'Ma' y 'però' = pero."
  },
  {
    id: "S3_N2_4", week: "S3", subLevel: "N2", level: "N2", topic: "verbos", type: "mcq", skill: "comprension", modes: ["normal", "cancha"],
    prompt: "En la cancha alguien dice: 'Non vedo l'arbitro, dov'è?'. ¿Qué verbo está usando?",
    speak: "Non vedo l'arbitro, dov'è?", phonetic: "non VE-do LAR-bit-ro",
    glossary: { vedo: "veo (verbo vedere)" },
    options: ["Vedere (ver) — 'no veo al árbitro'", "Venire (venir) — 'no vengo'", "Volere (querer) — 'no quiero'", "Vincere (ganar) — 'no gano'"],
    optionNotes: [
      "¡Correcto! 'Vedere' = ver (io vedo, tu vedi, lui vede).",
      "Venire en 1a persona es 'vengo'.",
      "Volere en 1a persona es 'voglio'.",
      "Vincere en 1a persona es 'vinco'."
    ],
    answer: 0, note: "Vedere = ver · Venire = venir."
  },
  {
    id: "S3_N2_5", week: "S3", subLevel: "N2", level: "N2", topic: "verbos", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Pides un favor muy amable en el bar usando el condicional 'quisiera' ('Vorrei'):",
    speak: "Vorrei un caffè macchiato, per favore", phonetic: "vor-REI un kaf-FÈ mak-KIA-to",
    glossary: { vorrei: "quisiera / me gustaría", macchiato: "cortado (con un chorrito de leche)" },
    options: ["Vorrei un caffè, per favore", "Voglio un caffè subito", "Devo un caffè", "Posso un caffè"],
    optionNotes: [
      "¡Eso! 'Vorrei...' (quisiera) es la fórmula reina para pedir cualquier cosa en Italia.",
      "'Voglio' suena un poco brusco con desconocidos; mejor 'Vorrei'.",
      "'Devo' significa debo.",
      "'Posso' requiere otro verbo ('Posso avere...')."
    ],
    answer: 0, note: "Para pedir en bares/tiendas usa siempre 'Vorrei...' (quisiera)."
  },
  {
    id: "S3_N2_6", week: "S3", subLevel: "N2", level: "N2", topic: "conectores", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "Si tu compañero dice 'Non vengo perché sono stanco', ¿qué conector usa?",
    speak: "Non vengo perché sono stanco", phonetic: "non VEN-go per-KÉ SO-no STAN-ko",
    glossary: { perché: "porque / ¿por qué?", stanco: "cansado" },
    options: ["'Perché' (sirve tanto para '¿por qué?' como para 'porque')", "'Però' (pero)", "'Quindi' (entonces)", "'Oppure' (o bien)"],
    optionNotes: [
      "¡Exacto! En italiano 'perché' es una sola palabra para pregunta y respuesta.",
      "'Però' es pero.",
      "'Quindi' es entonces / así que.",
      "'Oppure' es o / o bien."
    ],
    answer: 0, note: "'Perché?' = ¿por qué? · 'Perché...' = porque..."
  },
  {
    id: "S3_N2_7", week: "S3", subLevel: "N2", level: "N2", topic: "falsos_amigos", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "En un formulario te piden 'la tua firma' y en el restaurante pides 'una tavola per quattro'. ¿Qué son?",
    speak: "La firma e la tavola", phonetic: "la FIR-ma e la TA-vo-la",
    glossary: { firma: "rúbrica / firma", tavola: "mesa" },
    options: ["Tu rúbrica/firma y una mesa", "Tu empresa y una tabla de madera", "Tu foto y una silla", "Tu nombre y la cuenta"],
    optionNotes: [
      "¡Bien! 'Firma' = rúbrica; 'tavola/tavolo' = mesa.",
      "Empresa en italiano se dice 'azienda'.",
      "Silla es 'sedia'.",
      "Cuenta es 'conto'."
    ],
    answer: 0, note: "Azienda = empresa · Firma = rúbrica · Tavolo = mesa."
  },
  {
    id: "S3_N2_8", week: "S3", subLevel: "N2", level: "N2", topic: "verbos", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Tus amigos te preguntan si vienes con ellos ('venire'): 'Vieni con noi?' y respondes '¡Sí, vengo con ustedes!':",
    speak: "Sì, vengo con voi!", phonetic: "SÌ, VEN-go kon VOI",
    glossary: { vengo: "vengo / voy para allá", voi: "ustedes / vosotros" },
    options: ["Sì, vengo con voi!", "Sì, vai con loro!", "Sì, veniamo con me!", "Sì, vengono con noi!"],
    optionNotes: [
      "¡Correcto! 'Io vengo' = yo vengo.",
      "'Vai con loro' es 'vas con ellos'.",
      "Mezcla 'nosotros venimos' con 'conmigo'.",
      "'Vengono' es 'ellos vienen'."
    ],
    answer: 0, note: "Venire: io vengo, tu vieni, lui viene, noi veniamo."
  },
  {
    id: "S3_N2_9", week: "S3", subLevel: "N2", level: "N2", topic: "conectores", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Quieres ofrecer dos opciones: '¿Vamos al bar o nos quedamos en casa?' ('o / oppure'):",
    speak: "Andiamo al bar oppure restiamo a casa?", phonetic: "an-DIA-mo al bar op-PU-re res-TIA-mo a KA-za",
    glossary: { oppure: "o / o bien", restiamo: "nos quedamos" },
    options: ["oppure", "senza", "anche", "quindi"],
    optionNotes: [
      "¡Eso! 'O' y 'oppure' significan 'o / o bien'.",
      "'Senza' es sin.",
      "'Anche' es también.",
      "'Quindi' es así que / por lo tanto."
    ],
    answer: 0, note: "'O' / 'oppure' = o."
  },
  {
    id: "S3_N2_10", week: "S3", subLevel: "N2", level: "N2", topic: "verbos", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "Cuando alguien dice 'Non dico niente' (verbo 'dire' = decir), ¿qué quiere decir?",
    speak: "Tranquillo, non dico niente!", phonetic: "non DI-ko NIEN-te",
    glossary: { dico: "digo (verbo dire)", niente: "nada" },
    options: ["No digo nada (guardo el secreto)", "No hago nada", "No veo nada", "No sé nada"],
    optionNotes: [
      "¡Exacto! 'Dire' (decir): io dico, tu dici, lui dice, noi diciamo.",
      "No hago nada sería 'non faccio niente'.",
      "No veo nada sería 'non vedo niente'.",
      "No sé nada sería 'non so niente'."
    ],
    answer: 0, note: "Dire: io dico, tu dici, lui dice, noi diciamo."
  },

  // =====================================================================
  // S3 · N3 (10 ejercicios: Oído, conjugación y mecánica verbal)
  // =====================================================================
  {
    id: "S3_N3_1", week: "S3", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👂 Escucha el audio y elige la frase exacta que dijeron:",
    speak: "Vado al bar, vieni?", phonetic: "VA-do al bar, VIE-ni",
    options: ["Vado al bar, vieni?", "Voglio un'altra birra", "Devo andare adesso", "Che facciamo oggi?"],
    optionNotes: [
      "¡Buen oído! Dijeron 'Vado al bar, vieni?'.",
      "No pidió cerveza.",
      "No dijo 'devo andare'.",
      "No preguntó 'che facciamo'."
    ],
    answer: 0, note: "'Vado' = voy · 'Vieni' = vienes."
  },
  {
    id: "S3_N3_2", week: "S3", subLevel: "N3", level: "N3", topic: "verbos", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Conjuga 'volere' para 'nosotros' (queremos): 'Noi ___ giocare!'",
    speak: "Noi vogliamo giocare!", phonetic: "noi vo-LIA-mo yo-KA-re",
    glossary: { vogliamo: "queremos" },
    options: ["vogliamo", "volemo", "voglio", "vogliono"],
    optionNotes: [
      "¡Exacto! 'Noi vogliamo' (con 'gli' sonando como LL).",
      "'Volemo' no existe en italiano estándar.",
      "'Voglio' es 'yo quiero'.",
      "'Vogliono' es 'ellos quieren'."
    ],
    answer: 0, note: "Volere: io voglio, tu vuoi, lui vuole, noi vogliamo, voi volete, loro vogliono."
  },
  {
    id: "S3_N3_3", week: "S3", subLevel: "N3", level: "N3", topic: "verbos", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Conjuga 'potere' para 'tú' (¿puedes?): 'Tu ___ venire stasera?'",
    speak: "Tu puoi venire stasera?", phonetic: "TU PUOI ve-NI-re sta-SE-ra",
    glossary: { puoi: "¿puedes?" },
    options: ["puoi", "posso", "può", "possiamo"],
    optionNotes: [
      "¡Bien! 'Tu puoi' = tú puedes.",
      "'Posso' es 'yo puedo'.",
      "'Può' es 'él/ella puede'.",
      "'Possiamo' es 'nosotros podemos'."
    ],
    answer: 0, note: "Potere: io posso, tu puoi, lui può, noi possiamo."
  },
  {
    id: "S3_N3_4", week: "S3", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👂 Escucha el audio y marca la frase exacta:",
    speak: "Un caffè senza zucchero, per favore", phonetic: "un kaf-FÈ SEN-tsa TSUK-ke-ro",
    options: ["Un caffè senza zucchero, per favore", "Vorrei un caffè macchiato", "Mangiamo una pizza insieme?", "Non vengo perché sono stanco"],
    optionNotes: [
      "¡Exacto! Pidió un café sin azúcar.",
      "No pidió macchiato.",
      "No habló de pizza.",
      "No dijo que está cansado."
    ],
    answer: 0, note: "'Senza zucchero' = sin azúcar."
  },
  {
    id: "S3_N3_5", week: "S3", subLevel: "N3", level: "N3", topic: "gramatica", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "¿Por qué 'Anche + io' se escribe 'Anch'io' con una H en medio?",
    speak: "Anch'io vengo!", phonetic: "an-KI-o VEN-go",
    options: ["Para mantener el sonido fuerte 'K' ante la 'i' (si no diría 'anchio' suave)", "Es solo adorno", "Porque 'io' empieza con H", "No lleva H"],
    optionNotes: [
      "¡Crack! Como 'anche' termina en 'e' y se elide ante 'io', la H protege el sonido 'ki'.",
      "No es adorno, cambia la pronunciación.",
      "'Io' no lleva H.",
      "Sí lleva H ('Anch'io')."
    ],
    answer: 0, note: "La H en italiano siempre protege el sonido duro de C y G."
  },
  {
    id: "S3_N3_6", week: "S3", subLevel: "N3", level: "N3", topic: "verbos", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Conjuga 'andare' para 'nosotros' (vamos): 'Stasera ___ in centro!'",
    speak: "Stasera andiamo in centro!", phonetic: "sta-SE-ra an-DIA-mo in CHEN-tro",
    glossary: { andiamo: "vamos" },
    options: ["andiamo", "vadiamo", "vado", "andate"],
    optionNotes: [
      "¡Correcto! En 'noi' y 'voi' vuelve a la raíz regular: 'andiamo', 'andate'.",
      "'Vadiamo' no existe.",
      "'Vado' es 'yo voy'.",
      "'Andate' es 'ustedes van'."
    ],
    answer: 0, note: "Andiamo! = ¡Vamos!"
  },
  {
    id: "S3_N3_7", week: "S3", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👂 Escucha el audio y elige la opción correcta:",
    speak: "Scusate raga, devo andare", phonetic: "sku-ZA-te RA-ga, DE-vo an-DA-re",
    options: ["Scusate raga, devo andare", "Dai, prendi la tua roba", "Non dico niente!", "Passami il burro"],
    optionNotes: [
      "¡Muy bien! Se disculpó y dijo que se tiene que ir.",
      "No dijo 'prendi la tua roba'.",
      "No dijo 'non dico niente'.",
      "No pidió mantequilla."
    ],
    answer: 0, note: "'Devo andare' = me tengo que ir."
  },
  {
    id: "S3_N3_8", week: "S3", subLevel: "N3", level: "N3", topic: "conectores", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Quieres conectar causa-efecto: 'Llueve mucho, así que / entonces nos quedamos en casa' ('quindi'):",
    speak: "Piove tanto, quindi restiamo a casa", phonetic: "PIO-ve TAN-to, KUIN-di res-TIA-mo a KA-za",
    glossary: { quindi: "así que / entonces / por lo tanto" },
    options: ["quindi", "senza", "però", "anche"],
    optionNotes: [
      "¡Exacto! 'Quindi' = así que / entonces.",
      "'Senza' es sin.",
      "'Però' es pero.",
      "'Anche' es también."
    ],
    answer: 0, note: "'Quindi' es súper usado en italiano hablado para decir 'entonces / así que'."
  },
  {
    id: "S3_N3_9", week: "S3", subLevel: "N3", level: "N3", topic: "verbos", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Conjuga 'fare' para 'tú' (¿qué haces?): 'Ehi, che ___?'",
    speak: "Ehi, che fai?", phonetic: "EI, ke FAI",
    glossary: { fai: "haces" },
    options: ["fai", "faccio", "fa", "fate"],
    optionNotes: [
      "¡Bien! 'Tu fai' = tú haces.",
      "'Faccio' es 'yo hago'.",
      "'Fa' es 'él/ella hace'.",
      "'Fate' es 'ustedes hacen'."
    ],
    answer: 0, note: "Che fai? = ¿Qué haces?"
  },
  {
    id: "S3_N3_10", week: "S3", subLevel: "N3", level: "N3", topic: "pronunciacion", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👂 Escucha el audio y selecciona qué frase escuchaste:",
    speak: "Vorrei un caffè macchiato, per favore", phonetic: "vor-REI un kaf-FÈ mak-KIA-to",
    options: ["Vorrei un caffè macchiato, per favore", "Voglio un'altra birra", "Questa felpa è troppo larga", "Sì, vengo con voi!"],
    optionNotes: [
      "¡Buen oído! 'Macchiato' se pronuncia 'mak-kia-to' (la H protege la K).",
      "No pidió cerveza.",
      "No habló de ropa.",
      "No dijo 'vengo con voi'."
    ],
    answer: 0, note: "C + H + I = KI ('macchiato')."
  },

  // =====================================================================
  // S3 · N4 (10 ejercicios: Armar oraciones y conjugar verbos clave)
  // =====================================================================
  {
    id: "S3_N4_1", week: "S3", subLevel: "N4", level: "N4", topic: "verbos", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#1e1b4b"/><text x="18" y="46" font-size="26">🚶‍♂️ ➔ 🍻</text><text x="12" y="18" fill="#c7d2fe" font-size="11" font-weight="bold">IO + ANDARE</text></svg>`,
    prompt: "Arma y conjuga 'andare': 'Yo voy al bar con mis amigos'",
    speak: "Io vado al bar con i miei amici", phonetic: "IO VA-do al bar kon i MIEI a-MI-chi",
    glossary: { amici: "amigos" },
    targetTokens: ["Io", "vado", "al", "bar", "con", "i", "miei", "amici"], extraTokens: ["ando", "vai"],
    options: ["Io vado al bar con i miei amici"], optionNotes: ["¡Exacto! Yo voy = 'Io vado'."], answer: 0, note: "Io vado = yo voy."
  },
  {
    id: "S3_N4_2", week: "S3", subLevel: "N4", level: "N4", topic: "verbos", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#312e81"/><text x="18" y="46" font-size="26">🍺 🍺 ✋</text><text x="12" y="18" fill="#e0e7ff" font-size="11" font-weight="bold">NOI + VOLERE</text></svg>`,
    prompt: "Arma y conjuga 'volere': 'Queremos dos cervezas por favor'",
    speak: "Vogliamo due birre per favore", phonetic: "vo-LIA-mo DU-e BIR-re per fa-VO-re",
    targetTokens: ["Vogliamo", "due", "birre", "per", "favore"], extraTokens: ["Voglio", "birra"],
    options: ["Vogliamo due birre per favore"], optionNotes: ["¡Bien! Nosotros queremos = 'Vogliamo'."], answer: 0, note: "Vogliamo + plural 'birre'."
  },
  {
    id: "S3_N4_3", week: "S3", subLevel: "N4", level: "N4", topic: "verbos", type: "sentence_builder", skill: "produccion", modes: ["normal"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#0f172a"/><text x="18" y="46" font-size="26">🏃‍♂️ ⏰ 👋</text><text x="12" y="18" fill="#34d399" font-size="11" font-weight="bold">IO + DOVERE</text></svg>`,
    prompt: "Arma la frase: 'Disculpen chavos, me tengo que ir ahora'",
    speak: "Scusate raga devo andare adesso", phonetic: "sku-ZA-te RA-ga DE-vo an-DA-re a-DES-so",
    targetTokens: ["Scusate", "raga", "devo", "andare", "adesso"], extraTokens: ["posso", "ieri"],
    options: ["Scusate raga devo andare adesso"], optionNotes: ["¡Perfecto!"], answer: 0, note: "'Devo andare' = me tengo que ir."
  },
  {
    id: "S3_N4_4", week: "S3", subLevel: "N4", level: "N4", topic: "conectores", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#1e293b"/><text x="18" y="46" font-size="26">☕ 🚫 🍬</text><text x="12" y="18" fill="#38bdf8" font-size="11" font-weight="bold">PEDIR CON CORTESÍA</text></svg>`,
    prompt: "Arma la frase: 'Quisiera un café sin azúcar por favor'",
    speak: "Vorrei un caffè senza zucchero per favore", phonetic: "vor-REI un kaf-FÈ SEN-tsa TSUK-ke-ro per fa-VO-re",
    targetTokens: ["Vorrei", "un", "caffè", "senza", "zucchero", "per", "favore"], extraTokens: ["con", "Prego"],
    options: ["Vorrei un caffè senza zucchero per favore"], optionNotes: ["¡Impecable!"], answer: 0, note: "'Vorrei ... senza ...'."
  },
  {
    id: "S3_N4_5", week: "S3", subLevel: "N4", level: "N4", topic: "verbos", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#064e3b"/><text x="18" y="46" font-size="26">🍕 🤝 😋</text><text x="12" y="18" fill="#a7f3d0" font-size="11" font-weight="bold">NOI + MANGIARE</text></svg>`,
    prompt: "Arma la propuesta: 'Esta noche comemos una pizza juntos'",
    speak: "Stasera mangiamo una pizza insieme", phonetic: "sta-SE-ra man-YA-mo u-na PIT-tsa in-SIE-me",
    targetTokens: ["Stasera", "mangiamo", "una", "pizza", "insieme"], extraTokens: ["mangio", "domani"],
    options: ["Stasera mangiamo una pizza insieme"], optionNotes: ["¡Eso!"], answer: 0, note: "Nosotros comemos = 'mangiamo'."
  },
  {
    id: "S3_N4_6", week: "S3", subLevel: "N4", level: "N4", topic: "conectores", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Completa la frase: 'No vengo porque estoy cansado' → 'Non vengo ___ sono stanco.'",
    speak: "Non vengo perché sono stanco", phonetic: "non VEN-go per-KÉ SO-no STAN-ko",
    options: ["perché", "però", "senza", "anche"],
    optionNotes: [
      "¡Exacto! 'Perché' = porque.",
      "'Però' es pero.",
      "'Senza' es sin.",
      "'Anche' es también."
    ],
    answer: 0, note: "Perché = porque / ¿por qué?"
  },
  {
    id: "S3_N4_7", week: "S3", subLevel: "N4", level: "N4", topic: "falsos_amigos", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Quieres decir que unos pantalones te quedan muy largos (de longitud, no de ancho): 'Questi pantaloni sono troppo ___.'",
    speak: "Questi pantaloni sono troppo lunghi", phonetic: "KUES-ti pan-ta-LO-ni SO-no TROP-po LUN-gi",
    glossary: { lunghi: "largos (longitud, plural)" },
    options: ["lunghi", "larghi", "corti", "stretti"],
    optionNotes: [
      "¡Bien! 'Lungo' (plural 'lunghi') = largo de longitud.",
      "'Larghi' significa anchos / holgados.",
      "'Corti' significa cortos.",
      "'Stretti' significa apretados."
    ],
    answer: 0, note: "Lungo/lunghi = largo · Largo/larghi = ancho."
  },
  {
    id: "S3_N4_8", week: "S3", subLevel: "N4", level: "N4", topic: "verbos", type: "sentence_builder", skill: "produccion", modes: ["normal"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#1e293b"/><text x="18" y="46" font-size="26">🌧️ 🏠 📺</text><text x="12" y="18" fill="#fbbf24" font-size="11" font-weight="bold">CONECTOR QUINDI</text></svg>`,
    prompt: "Arma la frase: 'Llueve mucho, así que nos quedamos en casa'",
    speak: "Piove tanto quindi restiamo a casa", phonetic: "PIO-ve TAN-to KUIN-di res-TIA-mo a KA-za",
    targetTokens: ["Piove", "tanto", "quindi", "restiamo", "a", "casa"], extraTokens: ["senza", "vado"],
    options: ["Piove tanto quindi restiamo a casa"], optionNotes: ["¡Correcto!"], answer: 0, note: "'Quindi' = así que / entonces."
  },
  {
    id: "S3_N4_9", week: "S3", subLevel: "N4", level: "N4", topic: "verbos", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "Preguntas si pueden sentarse aquí: 'Scusa, ___ sederci qui?' (nosotros podemos):",
    speak: "Scusa, possiamo sederci qui?", phonetic: "SKU-za, pos-SIA-mo se-DER-chi KUI",
    options: ["possiamo", "posso", "potete", "possono"],
    optionNotes: [
      "¡Exacto! Nosotros podemos = 'possiamo'.",
      "'Posso' es yo puedo.",
      "'Potete' es ustedes pueden.",
      "'Possono' es ellos pueden."
    ],
    answer: 0, note: "Noi possiamo = podemos."
  },
  {
    id: "S3_N4_10", week: "S3", subLevel: "N4", level: "N4", topic: "verbos", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "Tu amigo dice 'Io prendo una birra' y tú respondes '¡Yo también quiero una!':",
    speak: "Anch'io ne voglio una!", phonetic: "an-KI-o ne VO-lio U-na",
    options: ["Anch'io!", "Senza io!", "Anche tu!", "Però io!"],
    optionNotes: [
      "¡Eso! 'Anch'io!' = ¡yo también!",
      "'Senza io' no existe.",
      "'Anche tu' es 'tú también'.",
      "'Però io' es 'pero yo'."
    ],
    answer: 0, note: "'Anch'io!' = yo también."
  },

  // =====================================================================
  // S3 · N5 (10 ejercicios: Jefe de Semana 3 — Modales, movimiento y trampas)
  // =====================================================================
  {
    id: "S3_N5_1", week: "S3", subLevel: "N5", level: "N5", topic: "falsos_amigos", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👑 Reto S3: Traduce correctamente esta frase llena de falsos amigos: 'Prendi la tua roba sulla tavola, però lascia il burro lì':",
    speak: "Prendi la tua roba sulla tavola, però lascia il burro lì", phonetic: "PREN-di la TU-a RO-ba SUL-la TA-vo-la",
    options: ["Agarra tus cosas sobre la mesa, pero deja la mantequilla ahí", "Agarra tu ropa en la tabla, pero deja el burro ahí", "Compra tu empresa en la mesa y come mantequilla", "Guarda tu balón en la silla sin azúcar"],
    optionNotes: [
      "¡Crack total! Roba = cosas, tavola = mesa, però = pero, burro = mantequilla.",
      "Caíste en tres falsos amigos ('ropa', 'tabla', 'burro').",
      "No habla de empresa ni comprar.",
      "No habla de balón ni azúcar."
    ],
    answer: 0, note: "Dominas los falsos amigos clave de S3."
  },
  {
    id: "S3_N5_2", week: "S3", subLevel: "N5", level: "N5", topic: "verbos", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#312e81"/><text x="18" y="46" font-size="26">👑 🍻 🚶‍♂️</text><text x="12" y="18" fill="#e0e7ff" font-size="11" font-weight="bold">JEFE S3 · INVITAR AL PLAN</text></svg>`,
    prompt: "👑 Arma la invitación: 'Vamos al bar esta noche, ¿vienes con nosotros?'",
    speak: "Andiamo al bar stasera vieni con noi", phonetic: "an-DIA-mo al bar sta-SE-ra VIE-ni kon NOI",
    targetTokens: ["Andiamo", "al", "bar", "stasera", "vieni", "con", "noi"], extraTokens: ["Vado", "vengo"],
    options: ["Andiamo al bar stasera vieni con noi"], optionNotes: ["¡Impecable! 'Andiamo' + 'vieni con noi'."], answer: 0, note: "Movimiento + invitación natural."
  },
  {
    id: "S3_N5_3", week: "S3", subLevel: "N5", level: "N5", topic: "verbos", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👑 Reto S3: ¿Cuál es la diferencia de tono entre 'Voglio un caffè' y 'Vorrei un caffè'?",
    speak: "Vorrei un caffè, per favore", phonetic: "vor-REI un kaf-FÈ",
    options: ["'Vorrei' (quisiera) es mucho más educado y natural al pedir algo", "'Voglio' es pasado y 'Vorrei' es futuro", "Significan 'no quiero'", "'Vorrei' solo se usa con amigos"],
    optionNotes: [
      "¡Exacto! 'Vorrei' suaviza la petición y te hace sonar educado y fluido.",
      "Ambos expresan deseo actual, solo cambia la cortesía.",
      "No son negativos.",
      "'Vorrei' se usa especialmente en bares, tiendas y restaurantes."
    ],
    answer: 0, note: "En barras y restaurantes: siempre 'Vorrei...'."
  },
  {
    id: "S3_N5_4", week: "S3", subLevel: "N5", level: "N5", topic: "conectores", type: "mcq", skill: "produccion", modes: ["normal"],
    prompt: "👑 Reto S3: Une las ideas: 'No sé a qué hora empieza, pero voy con ustedes' → 'Non ___ a che ora inizia, ___ vengo con voi.'",
    speak: "Non so a che ora inizia, però vengo con voi", phonetic: "non SO a ke O-ra i-NIT-tsia, pe-RÒ VEN-go kon VOI",
    options: ["so / però", "posso / senza", "faccio / quindi", "dico / anche"],
    optionNotes: [
      "¡Bien! 'Non so' (no sé) + 'però' (pero).",
      "'Posso' es puedo y 'senza' es sin.",
      "'Faccio' es hago y 'quindi' es así que.",
      "'Dico' es digo y 'anche' es también."
    ],
    answer: 0, note: "Sapere (non so) + però."
  },
  {
    id: "S3_N5_5", week: "S3", subLevel: "N5", level: "N5", topic: "verbos", type: "sentence_builder", skill: "produccion", modes: ["normal"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#064e3b"/><text x="18" y="46" font-size="26">😴 ❌ 🎉</text><text x="12" y="18" fill="#a7f3d0" font-size="11" font-weight="bold">JEFE S3 · EXPLICAR MOTIVO</text></svg>`,
    prompt: "👑 Arma la frase: 'Hoy no puedo salir porque estoy muy cansado'",
    speak: "Oggi non posso uscire perché sono molto stanco", phonetic: "OD-yi non POS-so u-SHI-re per-KÉ SO-no MOL-to STAN-ko",
    glossary: { uscire: "salir" },
    targetTokens: ["Oggi", "non", "posso", "uscire", "perché", "sono", "molto", "stanco"], extraTokens: ["voglio", "però"],
    options: ["Oggi non posso uscire perché sono molto stanco"], optionNotes: ["¡Nivel B1 sólido!"], answer: 0, note: "'Non posso uscire perché...'."
  },
  {
    id: "S3_N5_6", week: "S3", subLevel: "N5", level: "N5", topic: "verbos", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👑 Reto S3: Identifica el infinitivo de estas 4 formas: 'vado', 'faccio', 'dico', 'so':",
    speak: "Andare, fare, dire, sapere", phonetic: "an-DA-re, FA-re, DI-re, sa-PE-re",
    options: ["Andare, fare, dire, sapere", "Venire, finire, dare, stare", "Volere, potere, dovere, avere", "Essere, vedere, bere, prendere"],
    optionNotes: [
      "¡Perfecto! Los 4 verbos irregulares más frecuentes del italiano.",
      "Esos son venir, terminar, dar, estar.",
      "Esos son querer, poder, deber, tener.",
      "Esos son ser, ver, beber, tomar."
    ],
    answer: 0, note: "Vado (andare), faccio (fare), dico (dire), so (sapere)."
  },
  {
    id: "S3_N5_7", week: "S3", subLevel: "N5", level: "N5", topic: "falsos_amigos", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👑 Reto S3: Si un italiano te dice 'Che strano, questa maglia è troppo larga ma le maniche sono corte', ¿qué pasa con la playera?",
    speak: "La maglia è larga ma le maniche sono corte", phonetic: "la MA-lia è LAR-ga ma le MA-ni-ke SO-no KOR-te",
    glossary: { maniche: "mangas" },
    options: ["Está muy ancha del cuerpo pero las mangas están cortas", "Está muy larga de altura y las mangas largas", "Está muy apretada", "Está sucia"],
    optionNotes: [
      "¡Exacto! 'Larga' = ancha, 'corte' = cortas.",
      "Larga de altura sería 'lunga'.",
      "Apretada sería 'stretta'.",
      "Sucia sería 'sporca'."
    ],
    answer: 0, note: "Larga = ancha · Lunga = larga."
  },
  {
    id: "S3_N5_8", week: "S3", subLevel: "N5", level: "N5", topic: "verbos", type: "sentence_builder", skill: "produccion", modes: ["normal", "noche"],
    sceneSvg: `<svg viewBox="0 0 240 72" width="100%" height="72"><rect width="240" height="72" rx="12" fill="#1e293b"/><text x="18" y="46" font-size="26">🍕 🥤 🙋‍♂️</text><text x="12" y="18" fill="#38bdf8" font-size="11" font-weight="bold">JEFE S3 · YO TAMBIÉN</text></svg>`,
    prompt: "👑 Arma la respuesta: '¡Yo también quiero comer una pizza juntos!'",
    speak: "Anch'io voglio mangiare una pizza insieme", phonetic: "an-KI-o VO-lio man-YA-re u-na PIT-tsa in-SIE-me",
    targetTokens: ["Anch'io", "voglio", "mangiare", "una", "pizza", "insieme"], extraTokens: ["posso", "senza"],
    options: ["Anch'io voglio mangiare una pizza insieme"], optionNotes: ["¡Brutal!"], answer: 0, note: "Anch'io + modal + infinitivo."
  },
  {
    id: "S3_N5_9", week: "S3", subLevel: "N5", level: "N5", topic: "conectores", type: "mcq", skill: "comprension", modes: ["normal"],
    prompt: "👑 Reto S3: ¿Qué significa 'Che facciamo, andiamo o restiamo qui?'?",
    speak: "Che facciamo, andiamo o restiamo qui?", phonetic: "ke fat-CHA-mo, an-DIA-mo o res-TIA-mo KUI",
    options: ["¿Qué hacemos, nos vamos o nos quedamos aquí?", "¿Qué comemos hoy?", "¿Quién viene mañana?", "¿Cuánto cuesta entrar?"],
    optionNotes: [
      "¡Bien! Frase clásica de grupo cuando deciden el siguiente paso.",
      "No habla de comer.",
      "No pregunta quién viene.",
      "No pregunta precio."
    ],
    answer: 0, note: "'Restare' = quedarse."
  },
  {
    id: "S3_N5_10", week: "S3", subLevel: "N5", level: "N5", topic: "verbos", type: "mcq", skill: "produccion", modes: ["normal", "noche"],
    prompt: "👑 Cierre S3: Respondes completo: 'No sé qué hacemos hoy, pero yo quiero ir al bar con ustedes':",
    speak: "Non so che facciamo oggi, però voglio andare al bar con voi!", phonetic: "non SO ke fat-CHA-mo OD-yi, pe-RÒ VO-lio an-DA-re al bar kon VOI",
    options: ["Non so che facciamo oggi, però voglio andare al bar con voi!", "Non voglio che siamo oggi, senza posso andare al bar con noi!", "Non dico che faccio ieri, quindi devo venire al bar con loro!", "Non vedo che fanno domani, anche vado al bar con me!"],
    optionNotes: [
      "¡Semana 3 dominada al 100%! Conjugaciones, modales y conectores impecables.",
      "Mezcla verbos y pronombres.",
      "Mezcla tiempos verbales.",
      "Mezcla personas gramaticales."
    ],
    answer: 0, note: "¡Listo para la Semana 4 (Bar, antro, shots y fiesta)!"
  }
];
