/* =====================================================================
   js/data.js — 500 ejercicios únicos (S1-S10 x N1-N5 x 10), Gramática,
                Lecturas Chat/Crónica y Humor/Memes IT
   ===================================================================== */

export const WEEKS_PLAN = [
  { id: "S1", level: "N1", title: "Saludos, cortesía y números", desc: "Romper el hielo, cuentas, precios y primeras reacciones" },
  { id: "S2", level: "N1", title: "Ubicación, tiempo y essere/avere", desc: "Direcciones, horarios, tener/ser y frases base" },
  { id: "S3", level: "N2", title: "Verbos de movimiento y conectores", desc: "Andare, fare, volere, potere y falsos amigos clave" },
  { id: "S4", level: "N2", title: "Bar, antro, shots, cigarro y música", desc: "Pedir tragos, shots, encendedor, bailar y pista" },
  { id: "S5", level: "N2", title: "Fútbol real y jerga de cancha", desc: "Partita, rigore, fuorigioco, reclamos y celebración" },
  { id: "S6", level: "N3", title: "Universidad, chisme y memes", desc: "Esame, appunti, pettegolezzo, meme, sbatti y figuraccia" },
  { id: "S7", level: "N3", title: "Partículas comodín: Ci y Ne", desc: "Ci sta, ci sto, ne voglio due, non ci posso credere" },
  { id: "S8", level: "N4", title: "Pasado próximo y verbos -isc-", desc: "Ho fatto, sono andato, capisco, finisco en plática real" },
  { id: "S9", level: "N4", title: "Falsos amigos y pronunciación fina", desc: "Dobles consonantes, C/G/H/GN/GLI y trampas del español" },
  { id: "S10", level: "N5", title: "Fluidez total: calle, fiesta y cancha", desc: "Modismos avanzados, ironía y reto social completo" }
];

export const SUBLEVELS_META = [
  { id: "N1", label: "N1 · Vocabulario y oído", desc: "Palabras clave y frases directas" },
  { id: "N2", label: "N2 · Contexto social", desc: "Reacciones reales en la calle, bar o cancha" },
  { id: "N3", label: "N3 · Verbos y mecánica", desc: "Conjugación, partículas y preposiciones" },
  { id: "N4", label: "N4 · Armar oraciones", desc: "Ordena las palabras y conjuga sin pistas" },
  { id: "N5", label: "N5 · Jefe de Semana", desc: "Reto mixto rápido de toda la semana" }
];

export const BADGES_CATALOG = [
  { id: "first_che_gol", icon: "⚽", title: "Primer Che gol!", desc: "Acierta tu primera frase de fútbol en cancha" },
  { id: "streak_7", icon: "🔥", title: "Racha de 7", desc: "Mantén 7 días seguidos practicando" },
  { id: "boss_s5", icon: "🛡️", title: "Sobreviví al jefe S5", desc: "Completa los 5 niveles de la Semana 5" },
  { id: "no_bestemmia", icon: "😇", title: "No usé la bestemmia", desc: "Completa el módulo Parolacce con sustitutos seguros" },
  { id: "street_spy", icon: "👂", title: "Oído de calle", desc: "Guarda 3 frases reales oídas con amigos" },
  { id: "boss_s10", icon: "👑", title: "Jefe Final Social", desc: "Completa las 10 semanas (50 niveles)" }
];

/* =====================================================================
   1. GUÍAS DE GRAMÁTICA APLICADA Y LABORATORIO DE TRANSFORMACIÓN
   ===================================================================== */
export const GRAMMAR_MODULES = [
  {
    id: "gram_pron",
    tag: "Mecánica 1 · Sonido",
    title: "Código de Pronunciación: C, G, H, GN y GLI",
    summary: "El italiano se lee exactamente como se escribe si dominas 4 interruptores.",
    rules: [
      "C / G + E, I suenan suaves: 'cena' (chena), 'giro' (yiro), 'ci sta' (chi sta).",
      "La H es un escudo duro: mete una H después de C o G para que suene fuerte: 'che' (ke), 'chi' (ki), 'spaghetti' (espagueti).",
      "GN suena como Ñ ('bagno' = baño, 'gnocchi' = ñoquis) y GLI suena como LL suave ('maglia' = malia, 'figlio' = filio).",
      "Las consonantes dobles se alargan medio segundo y cambian el sentido: 'pala' (pala) vs 'palla' (balón), 'note' (notas) vs 'notte' (noche)."
    ],
    drills: [
      {
        prompt: "Transforma el sonido suave a duro: ¿Cómo escribes '¿Quién es?' (sonido 'ki è')?",
        speak: "Chi è?", phonetic: "KI è",
        targetTokens: ["Chi", "è"], extraTokens: ["Ci", "Che"],
        note: "Con H ('Chi') suena 'ki' (quién). Sin H ('Ci') suena 'chi' (nos/ahí)."
      },
      {
        prompt: "Arma la frase marcando GN y GLI: 'Me pongo la playera y voy al baño'",
        speak: "Metto la maglia e vado in bagno", phonetic: "MET-to la MA-lia e VA-do in BA-ño",
        targetTokens: ["Metto", "la", "maglia", "e", "vado", "in", "bagno"], extraTokens: ["malia", "baño"],
        note: "'maglia' (gli = ll) y 'bagno' (gn = ñ)."
      }
    ]
  },
  {
    id: "gram_prep",
    tag: "Mecánica 2 · Fusión",
    title: "Cámara de Fusión: Preposiciones + Artículos",
    summary: "En español solo fusionas 'al' y 'del'. En italiano se fusionan casi todas.",
    rules: [
      "A + il = AL ('Vado al bar'), A + la = ALLA ('Alla salute!'), A + i = AI ('Ai ragazzi').",
      "IN + il = NEL ('Nel locale' = en el club), IN + la = NELLA ('Nella borsa'), IN + i = NEI.",
      "DI + il = DEL ('Il prezzo del biglietto'), DI + la = DELLA ('La fine della partita').",
      "SU + il = SUL ('Sul tavolo' = sobre la mesa), SU + la = SULLA ('Sulla pista' = en la pista)."
    ],
    drills: [
      {
        prompt: "Fusiona (in + il = nel): 'Hay mucha gente en el club esta noche'",
        speak: "C'è tanta gente nel locale stasera", phonetic: "chè TAN-ta YEN-te nel lo-KA-le sta-SE-ra",
        targetTokens: ["C'è", "tanta", "gente", "nel", "locale", "stasera"], extraTokens: ["in il", "sul"],
        note: "'in + il' siempre se fusiona en 'nel'."
      },
      {
        prompt: "Fusiona (su + la = sulla): 'El encendedor está sobre la mesa'",
        speak: "L'accendino è sulla tavola", phonetic: "lat-chen-DI-no è SUL-la TA-vo-la",
        targetTokens: ["L'accendino", "è", "sulla", "tavola"], extraTokens: ["su la", "della"],
        note: "'su + la' se fusiona en 'sulla'."
      }
    ]
  },
  {
    id: "gram_cine",
    tag: "Mecánica 3 · Comodines",
    title: "Las Partículas Comodín: CI vs NE",
    summary: "El secreto para sonar italiano nativo y dejar de repetir sustantivos.",
    rules: [
      "CI = 'ahí / en eso / con eso'. Reemplaza un lugar o un plan: 'Vado a Roma' → 'Ci vado domani' (Voy allá mañana).",
      "Por eso existen 'Ci sta!' (cabe en eso = me late), 'Ci sto!' (estoy en eso = le entro), 'Ci vediamo' (nos vemos ahí).",
      "NE = 'de eso / unos cuantos'. Se usa siempre que dices una cantidad: 'Quanti shot vuoi?' → 'Ne voglio due' (De esos quiero dos).",
      "También en 'Che ne so?' (¿Qué sé yo de eso?) y 'Non ne posso più' (Ya no aguanto más de esto)."
    ],
    drills: [
      {
        prompt: "Usa NE para responder con cantidad: '¿Cigarros? De esos tengo tres'",
        speak: "Sigarette? Ne ho tre", phonetic: "si-ga-RET-te? ne HO TRE",
        targetTokens: ["Sigarette?", "Ne", "ho", "tre"], extraTokens: ["Ci", "hanno"],
        note: "Siempre que cuentas cuántos tienes/quieres de algo mencionado, va 'Ne'."
      },
      {
        prompt: "Usa CI para reemplazar el lugar: '¿Vas al antro? Sí, voy ahí a medianoche'",
        speak: "Sì ci vado a mezzanotte", phonetic: "SÌ chi VA-do a med-dza-NOT-te",
        targetTokens: ["Sì", "ci", "vado", "a", "mezzanotte"], extraTokens: ["ne", "ando"],
        note: "'Ci' reemplaza 'in discoteca / al locale'."
      }
    ]
  },
  {
    id: "gram_isc",
    tag: "Mecánica 4 · Verbos",
    title: "Los Verbos con Escudo -ISC- (Capire, Finire, Preferire)",
    summary: "Un grupo enorme de verbos en -IRE mete '-isc-' en 4 personas.",
    rules: [
      "Aplica a: capire (entender), finire (terminar), preferire (preferir), pulire (limpiar), spedire (enviar).",
      "Singular + Ellos llevan -ISC-: io capisco, tu capisci, lui capisce, loro capiscono.",
      "Nosotros y Ustedes NO llevan -ISC-: noi capiamo, voi capite.",
      "Ejemplo de calle: 'Non capisco niente!' (¡No entiendo nada!) vs 'Capiamo tutto' (Entendemos todo)."
    ],
    drills: [
      {
        prompt: "Conjuga 'capire' para ti: 'Disculpa, no entiendo cuando hablas rápido'",
        speak: "Scusa non capisco quando parli veloce", phonetic: "SKU-za non ka-PIS-ko KUAN-do PAR-li ve-LO-che",
        targetTokens: ["Scusa", "non", "capisco", "quando", "parli", "veloce"], extraTokens: ["capo", "capiamo"],
        note: "Io capisco (con -isc-)."
      },
      {
        prompt: "Conjuga 'finire' para nosotros: 'Terminamos el partido y vamos al bar'",
        speak: "Finiamo la partita e andiamo al bar", phonetic: "fi-NIA-mo la par-TI-ta e an-DIA-mo al bar",
        targetTokens: ["Finiamo", "la", "partita", "e", "andiamo", "al", "bar"], extraTokens: ["Finischiamo", "Vado"],
        note: "En 'noi' desaparece el -isc-: 'Finiamo'."
      }
    ]
  },
  {
    id: "gram_passato",
    tag: "Mecánica 5 · Pasado",
    title: "El Pasado Real: AVERE vs ESSERE (Passato Prossimo)",
    summary: "En la calle casi nunca se usa el pretérito simple; todo va compuesto.",
    rules: [
      "Fórmula: [Avere o Essere en presente] + [Participio: -ato / -uto / -ito].",
      "Usa ESSERE con movimiento o cambio (andare, venire, uscire, tornare, arrivare, stare) y concuerda género/número: 'Sono andato' (hombre) / 'Siamo andati' (grupo).",
      "Usa AVERE para casi todo lo demás (mangiare, bere, fare, vedere, giocare): 'Ho bevuto due birre' (Tomé dos cervezas).",
      "Participios irregulares top: fare → fatto, dire → detto, vedere → visto, bere → bevuto, prendere → preso."
    ],
    drills: [
      {
        prompt: "Pasa a pasado con ESSERE: 'Ayer fuimos al antro todos juntos'",
        speak: "Ieri siamo andati in discoteca tutti insieme", phonetic: "IE-ri SIA-mo an-DA-ti in dis-ko-TE-ka TUT-ti in-SIE-me",
        targetTokens: ["Ieri", "siamo", "andati", "in", "discoteca", "tutti", "insieme"], extraTokens: ["abbiamo", "andato"],
        note: "Movimiento con 'noi' → 'siamo andati' (termina en -i por plural)."
      },
      {
        prompt: "Pasa a pasado con AVERE: '¿Viste qué golazo metió?'",
        speak: "Hai visto che gol ha fatto?", phonetic: "hai VIS-to ke GOL ha FAT-to",
        targetTokens: ["Hai", "visto", "che", "gol", "ha", "fatto?"], extraTokens: ["Sei", "veduto"],
        note: "Vedere → 'hai visto'; fare → 'ha fatto'."
      }
    ]
  }
];

/* =====================================================================
   2. LECTURAS CORTAS ESTILO CHAT Y CRÓNICA (CON MINI-QUIZ DE COMPRENSIÓN)
   ===================================================================== */
export const READINGS_BANK = [
  {
    id: "read_chat_fiesta",
    tag: "💬 Chat de WhatsApp · Viernes 22:30",
    title: "Armando la salida al antro",
    glossary: {
      "che si fa": "¿qué se hace?",
      "ci sto": "le entro / va",
      locale: "club / antro",
      "saltare la fila": "saltarse la fila",
      cicchetti: "shots",
      accendino: "encendedor"
    },
    messages: [
      { sender: "Marco", side: "left", text: "Raga, allora che si fa stasera? Restiamo in centro o andiamo in discoteca?" },
      { sender: "Giulia", side: "left", text: "Dai, andiamo al locale nuovo vicino alla stazione! C'è un DJ set figo e fino a mezzanotte si entra gratis." },
      { sender: "Tu (Max)", side: "right", text: "Ci sto! Però arrivo verso le undici e mezza, non voglio fare figuracce arrivando tardi." },
      { sender: "Marco", side: "left", text: "Tranquillo, ti aspettiamo fuori. Portati un accendino che il mio è scarico e ci prendiamo due cicchetti appena entriamo!" }
    ],
    questions: [
      {
        prompt: "¿Por qué Giulia propone ir al club nuevo antes de medianoche?",
        options: ["Porque hasta las 12 se entra gratis y hay buen DJ", "Porque cierra a las 12", "Porque regalan comida", "Porque está al lado de la cancha"],
        optionNotes: [
          "¡Exacto! 'Fino a mezzanotte si entra gratis' significa que hasta medianoche la entrada es libre.",
          "Incorrecto: a medianoche apenas empieza lo bueno y se acaba la entrada gratis.",
          "Incorrecto: no menciona comida, habla de un 'DJ set figo' (chido).",
          "Incorrecto: dice 'vicino alla stazione' (cerca de la estación)."
        ],
        answer: 0
      },
      {
        prompt: "¿Qué le pide Marco que lleve porque el suyo ya no sirve ('è scarico')?",
        options: ["Un encendedor", "Un balón", "Los apuntes", "Efectivo"],
        optionNotes: [
          "¡Correcto! 'Portati un accendino che il mio è scarico' = tráete un encendedor que el mío se quedó sin gas/carga.",
          "Incorrecto: van de fiesta, no a jugar.",
          "Incorrecto: 'appunti' son apuntes de clase.",
          "Incorrecto: 'contanti' es efectivo; aquí pide un 'accendino'."
        ],
        answer: 0
      },
      {
        prompt: "¿Qué van a pedir apenas entren al lugar?",
        options: ["Dos shots ('due cicchetti')", "Dos cafés sin azúcar", "La cuenta", "Una pizza para llevar"],
        optionNotes: [
          "¡Así es! 'Ci prendiamo due cicchetti' = nos echamos dos shots.",
          "Incorrecto: en el antro van por shots, no por café.",
          "Incorrecto: apenas van entrando.",
          "Incorrecto: no mencionan pizza en este chat."
        ],
        answer: 0
      }
    ]
  },
  {
    id: "read_cronica_partido",
    tag: "⚽ Crónica exprés · Liga Universitaria",
    title: "Empate agónico en el minuto 90",
    glossary: {
      partitaccia: "partido malísimo / durísimo",
      sotto: "abajo en el marcador",
      rigore: "penal",
      portiere: "portero",
      pareggio: "empate",
      "che sfiga": "¡qué mala suerte!"
    },
    messages: [
      { sender: "Crónica", side: "left", text: "Che partitaccia ieri sera! Nel primo tempo siamo andati sotto di due gol perché abbiamo sbagliato troppi passaggi." },
      { sender: "Crónica", side: "left", text: "Nella ripresa però abbiamo cambiato ritmo: al settantesimo Luca ha segnato un golazo all'incrocio!" },
      { sender: "Crónica", side: "left", text: "All'ultimo minuto l'arbitro ci ha dato un calcio di rigore. Il loro portiere ha toccato la palla, ma è entrata lo stesso: pareggio 2-2!" },
      { sender: "Marco", side: "right", text: "Mamma mia che ansia! Peccato per il palo nel finale, altrimenti vincevamo 3-2. Che sfiga!" }
    ],
    questions: [
      {
        prompt: "¿Cómo terminó el primer tiempo para el equipo?",
        options: ["Perdiendo por dos goles ('sotto di due gol')", "Ganando 2-0", "Empatados sin goles", "Suspendido por lluvia"],
        optionNotes: [
          "¡Correcto! 'Siamo andati sotto di due gol' significa que iban abajo por dos goles.",
          "Incorrecto: iban perdiendo, no ganando.",
          "Incorrecto: el empate 2-2 llegó hasta el minuto 90.",
          "Incorrecto: no hubo lluvia."
        ],
        answer: 0
      },
      {
        prompt: "¿Cómo cayó el gol del empate 2-2 en el último minuto?",
        options: ["De penal ('calcio di rigore'), aunque el portero la tocó", "De tiro libre directo", "Autogol del defensa", "De cabeza en un córner"],
        optionNotes: [
          "¡Exacto! El árbitro marcó 'calcio di rigore' y el balón entró pese al roce del 'portiere'.",
          "Incorrecto: fue penal, no tiro libre.",
          "Incorrecto: lo cobraron ellos de penal.",
          "Incorrecto: no fue en tiro de esquina."
        ],
        answer: 0
      },
      {
        prompt: "¿Por qué Marco dice al final 'Che sfiga!'?",
        options: ["Porque pegaron un balón en el poste al final y pudieron ganar 3-2", "Porque perdieron el partido", "Porque expulsaron al portero", "Porque se perdió su mochila"],
        optionNotes: [
          "¡Bien leído! 'Peccato per il palo nel finale' = lástima por el poste al final.",
          "Incorrecto: empataron 2-2.",
          "Incorrecto: no hubo expulsados.",
          "Incorrecto: habla del balón al poste."
        ],
        answer: 0
      }
    ]
  },
  {
    id: "read_chat_chisme",
    tag: "🤫 Chat · Domingo por la tarde",
    title: "El chisme del sábado y el meme del grupo",
    glossary: {
      pettegolezzo: "chisme",
      limonando: "besándose / fajando",
      figuraccia: "oso / papelón",
      "mi fa morire": "me mata de risa",
      sbatti: "flojera / hueva"
    },
    messages: [
      { sender: "Sara", side: "left", text: "Raga, avete visto il meme che ha mandato Leo sul gruppo? Mi fa morire!" },
      { sender: "Tu (Max)", side: "right", text: "Sì ahaha! Ma poi com'è finita ieri sera? Ho sentito un pettegolezzo assurdo..." },
      { sender: "Sara", side: "left", text: "Non ci puoi credere: Matteo e Chiara stavano limonando davanti all'entrata e proprio in quel momento è uscito il professore di economia!" },
      { sender: "Tu (Max)", side: "right", text: "Nooo, che figuraccia! Domani in aula sarà un drama totale. Che sbatti andare a lezione alle otto!" }
    ],
    questions: [
      {
        prompt: "¿Qué pasó afuera de la entrada que provocó tanta pena?",
        options: ["Matteo y Chiara se estaban besando justo cuando salió su profesor", "Se pelearon con el guardia", "Perdieron las llaves del coche", "Se cayó la mesa de bebidas"],
        optionNotes: [
          "¡Exacto! 'Stavano limonando... è uscito il professore' = estaban fajando cuando salió el profe.",
          "Incorrecto: no hubo pelea.",
          "Incorrecto: no menciona llaves.",
          "Incorrecto: no se cayó ninguna mesa."
        ],
        answer: 0
      },
      {
        prompt: "¿Qué significa la reacción 'Che figuraccia!'?",
        options: ["¡Qué oso / qué papelón!", "¡Qué buena figura!", "¡Qué suerte!", "¡Qué buena idea!"],
        optionNotes: [
          "¡Correcto! 'Fare una figuraccia' es hacer el ridículo o pasar mucha pena.",
          "Incorrecto: es un falso amigo; no habla de físico sino de vergüenza.",
          "Incorrecto: mala suerte sería 'Che sfiga!'.",
          "Incorrecto: es una situación vergonzosa."
        ],
        answer: 0
      }
    ]
  }
];

/* =====================================================================
   3. HUMOR ITALIANO, MEMES Y CHISTES CULTURALES (PARA PESTAÑA "OÍ ALGO")
   ===================================================================== */
export const MEMES_HUMOR_BANK = [
  {
    id: "meme_01",
    badge: "🍝 Drama Culinario",
    memeTop: "YO: *Parto los espaguetis a la mitad antes de echarlos al agua*",
    memeBottom: "MI AMIGO ITALIANO: *Llama a los Carabinieri*",
    punchlineIt: "Ma sei pazzo?! Non si spezzano gli spaghetti!",
    speak: "Ma sei pazzo?! Non si spezzano gli spaghetti!",
    explanation: "En Italia romper la pasta larga o ponerle piña a la pizza activa el modo drama teatral. Si quieres bromear con ellos, diles 'Tranquillo, stavo scherzando!' (Tranquilo, estaba bromeando)."
  },
  {
    id: "meme_02",
    badge: "😩 Sarcasmo Clásico",
    memeTop: "Llegas corriendo bajo la lluvia y el tren cierra las puertas en tu cara:",
    memeBottom: "✨ MAI UNA GIOIA ✨",
    punchlineIt: "Mai una gioia, proprio mai!",
    speak: "Mai una gioia!",
    explanation: "'Mai una gioia' (Ni una alegría / ni una buena) es el meme-frase #1 de los jóvenes italianos cuando todo sale ligeramente mal. Úsalo con tono dramático cuando fallas un tiro fácil."
  },
  {
    id: "meme_03",
    badge: "☕ Regla no escrita",
    memeTop: "Pides un cappuccino a las 4 de la tarde después de comer pasta:",
    memeBottom: "EL MESERO: *Te mira como si hubieras cometido un crimen*",
    punchlineIt: "Un cappuccino dopo pranzo?! Ma dai!",
    speak: "Un cappuccino dopo pranzo?!",
    explanation: "Para los italianos la leche caliente es solo de desayuno (hasta las 11 AM). Después de comer o cenar siempre piden 'Un caffè' (espresso solo) o 'Un caffè macchiato'."
  },
  {
    id: "meme_04",
    badge: "🤌 El gesto universal",
    memeTop: "Cuando alguien dice una tontería o llega 40 minutos tarde:",
    memeBottom: "🤌 MA CHE STAI DICENDO?! 🤌",
    punchlineIt: "Ma che cosa stai dicendo?!",
    speak: "Ma che cosa stai dicendo?",
    explanation: "La mano en piña moviéndose hacia ti no significa 'comida' ni 'dinero': significa '¿Pero qué estás diciendo? / ¿Qué onda contigo?'. Es el signo de interrogación físico."
  }
];

/* =====================================================================
   4. SEMILLAS TEMÁTICAS + GENERADOR DE 500 EJERCICIOS ÚNICOS (S1-S10 x N1-N5 x 10)
   ===================================================================== */
const BASE_SEEDS = [
  // S1: Saludos, cortesía y números
  { week: "S1", topic: "saludos", skill: "produccion", modes: ["normal", "noche"], prompt: "Llegas a cenar con tus amigos a las 8 PM. ¿Qué dices?", speak: "Buonasera raga, tutto bene?", phonetic: "buo-na-SE-ra RA-ga", glossary: { raga: "chavos / banda", "tutto bene": "¿todo bien?" }, options: ["Buonasera raga!", "Buongiorno!", "Arrivederci!", "Prego!"], optionNotes: ["¡Exacto! Después de las 6 PM se saluda con 'Buonasera'.", "'Buongiorno' solo se usa de mañana y hasta media tarde.", "'Arrivederci' es despedida formal, no saludo de llegada.", "'Prego' significa 'de nada' o 'adelante'."], answer: 0, note: "Después de las 5-6 PM siempre 'Buonasera'." },
  { week: "S1", topic: "cortesia", skill: "comprension", modes: ["normal", "noche"], prompt: "Dices 'Grazie mille!' al mesero y responde 'Figurati!'. ¿Qué significa?", speak: "Figurati!", phonetic: "fi-GU-ra-ti", glossary: { "grazie mille": "mil gracias" }, options: ["No hay de qué / ni lo menciones", "Fíjate bien", "Son mil euros", "Perdón"], optionNotes: ["¡Correcto! 'Figurati' es la forma amable de decir 'de nada / cómo crees'.", "Falso amigo: no significa 'fíjate'.", "Incorrecto: no habla de dinero.", "Incorrecto: perdón es 'scusa'."], answer: 0, note: "'Figurati!' = de nada / ni lo menciones." },
  { week: "S1", topic: "numeros", skill: "comprension", modes: ["normal", "noche"], prompt: "El bartender te cobra: 'Sono quindici euro'. ¿Cuánto es?", speak: "Sono quindici euro", phonetic: "SO-no KUIN-di-chi EU-ro", glossary: { sono: "son", quindici: "15" }, options: ["15 euros", "50 euros", "5 euros", "14 euros"], optionNotes: ["¡Bien! 'Quindici' = 15.", "50 se dice 'cinquanta'.", "5 se dice 'cinque'.", "14 se dice 'quattordici'."], answer: 0, note: "15 = quindici, 50 = cinquanta." },
  { week: "S1", topic: "cortesia", skill: "produccion", modes: ["normal", "noche"], prompt: "Pides la cuenta al mesero después de cenar:", speak: "Il conto, per favore", phonetic: "il KON-to, per fa-VO-re", glossary: { "il conto": "la cuenta" }, options: ["Il conto, per favore", "Il denaro, grazie", "Il prezzo, prego", "Quanto sei?"], optionNotes: ["¡Perfecto! 'Il conto' es la cuenta del bar o restaurante.", "'Denaro' es dinero en general, no la cuenta.", "'Prezzo' es el precio de un producto.", "Incorrecto: eso significa '¿cuánto eres?'."], answer: 0, note: "'Il conto, per favore'." },
  { week: "S1", topic: "saludos", skill: "comprension", modes: ["normal", "noche"], prompt: "Te escriben 'Ci vediamo stasera!'. ¿Cuándo se ven?", speak: "Ci vediamo stasera!", phonetic: "chi ve-DIA-mo sta-SE-ra", glossary: { "ci vediamo": "nos vemos", stasera: "esta noche" }, options: ["Esta noche", "Ayer tarde", "Mañana temprano", "El próximo mes"], optionNotes: ["¡Exacto! 'Stasera' = esta noche.", "Ayer se dice 'ieri'.", "Mañana se dice 'domani'.", "Incorrecto: habla de hoy por la noche."], answer: 0, note: "'Stasera' = questa sera." },

  // S2: Ubicación, tiempo y essere/avere
  { week: "S2", topic: "direcciones", skill: "produccion", modes: ["normal", "noche"], prompt: "Preguntas rápido en el bar dónde está el baño: 'Scusa, ___ il bagno?'", speak: "Scusa, dov'è il bagno?", phonetic: "SKU-za, do-VÈ il BA-ño", glossary: { "il bagno": "el baño" }, options: ["dov'è", "quanto è", "chi è", "cos'è"], optionNotes: ["¡Correcto! 'Dove + è' se contrae a 'dov'è' (¿dónde está?).", "'Quanto è' pregunta precio, no lugar.", "'Chi è' significa '¿quién es?'.", "'Cos'è' significa '¿qué es?'."], answer: 0, note: "'Dov'è' = ¿dónde está?" },
  { week: "S2", topic: "verbos", skill: "produccion", modes: ["normal", "cancha"], prompt: "Completa con 'avere': 'Noi ___ una partita stasera.'", speak: "Noi abbiamo una partita stasera", phonetic: "noi ab-BIA-mo", glossary: { partita: "partido", stasera: "esta noche" }, options: ["abbiamo", "siamo", "hanno", "avete"], optionNotes: ["¡Eso! Nosotros tenemos = 'noi abbiamo'.", "'Siamo' significa 'somos/estamos' (verbo essere).", "'Hanno' es 'ellos tienen'.", "'Avete' es 'ustedes tienen'."], answer: 0, note: "Noi abbiamo = nosotros tenemos." },
  { week: "S2", topic: "verbos", skill: "produccion", modes: ["normal", "noche"], prompt: "Completa con 'essere': 'Io ___ messicano.'", speak: "Io sono messicano", phonetic: "IO SO-no mes-si-KA-no", glossary: { messicano: "mexicano" }, options: ["sono", "ho", "sei", "siamo"], optionNotes: ["¡Bien! Yo soy = 'io sono'.", "'Ho' es 'yo tengo' (avere).", "'Sei' es 'tú eres'.", "'Siamo' es 'nosotros somos'."], answer: 0, note: "Io sono = yo soy / estoy." },
  { week: "S2", topic: "tiempo", skill: "comprension", modes: ["normal", "cancha"], prompt: "Preguntan: 'Giochi oggi o domani?'. ¿Qué quieren saber?", speak: "Giochi oggi o domani?", phonetic: "YO-ki OD-yi o do-MA-ni", glossary: { giochi: "¿juegas?", oggi: "hoy", domani: "mañana" }, options: ["¿Juegas hoy o mañana?", "¿Jugaste ayer?", "¿Siempre juegas?", "¿Nunca juegas?"], optionNotes: ["¡Exacto! Oggi = hoy, domani = mañana.", "Ayer es 'ieri'.", "Siempre es 'sempre'.", "Nunca es 'mai'."], answer: 0, note: "Oggi = hoy, domani = mañana." },
  { week: "S2", topic: "tiempo", skill: "produccion", modes: ["normal", "cancha"], prompt: "Quieres decir 'Nunca falto al partido': 'Non manco ___ alla partita.'", speak: "Non manco mai alla partita", phonetic: "non MAN-ko MAI", glossary: { "non ... mai": "nunca", partita: "partido" }, options: ["mai", "sempre", "ieri", "oggi"], optionNotes: ["¡Correcto! 'Non + verbo + mai' = nunca.", "'Sempre' significa siempre.", "'Ieri' significa ayer.", "'Oggi' significa hoy."], answer: 0, note: "Doble negación obligatoria: 'Non ... mai'." },

  // S3: Verbos de movimiento y conectores
  { week: "S3", topic: "verbos", skill: "produccion", modes: ["normal", "noche"], prompt: "Dices 'Voy al bar, ¿vienes?': '___ al bar, vieni?'", speak: "Vado al bar, vieni?", phonetic: "VA-do al bar, VIE-ni", glossary: { vieni: "¿vienes?" }, options: ["Vado", "Ando", "Vai", "Vanno"], optionNotes: ["¡Exacto! Io vado = yo voy.", "'Ando' no existe en presente en italiano.", "'Vai' es 'tú vas'.", "'Vanno' es 'ellos van'."], answer: 0, note: "Andare: io vado, tu vai, lui va, noi andiamo." },
  { week: "S3", topic: "verbos", skill: "produccion", modes: ["normal", "noche"], prompt: "Respondes 'Quiero otra cerveza' (volere): '___ un'altra birra.'", speak: "Voglio un'altra birra", phonetic: "VO-lio u-NAL-tra BIR-ra", glossary: { "un'altra": "otra", birra: "cerveza" }, options: ["Voglio", "Posso", "So", "Dico"], optionNotes: ["¡Bien! Io voglio = yo quiero.", "'Posso' es 'yo puedo'.", "'So' es 'yo sé'.", "'Dico' es 'yo digo'."], answer: 0, note: "Volere = querer (io voglio)." },
  { week: "S3", topic: "verbos", skill: "produccion", modes: ["normal", "noche"], prompt: "Preguntas '¿Qué hacemos hoy?' (fare): 'Che ___ oggi?'", speak: "Che facciamo oggi?", phonetic: "ke fat-CHA-mo OD-yi", glossary: { che: "qué", oggi: "hoy" }, options: ["facciamo", "faremo", "siamo", "diciamo"], optionNotes: ["¡Correcto! Noi facciamo = nosotros hacemos.", "'Faremo' es futuro ('haremos').", "'Siamo' es 'somos'.", "'Diciamo' es 'decimos'."], answer: 0, note: "Fare: io faccio, noi facciamo." },
  { week: "S3", topic: "conectores", skill: "produccion", modes: ["normal", "noche"], prompt: "Pides un café sin azúcar: 'Un caffè ___ zucchero.'", speak: "Un caffè senza zucchero", phonetic: "SEN-tsa TSUK-ke-ro", glossary: { zucchero: "azúcar" }, options: ["senza", "con", "anche", "più"], optionNotes: ["¡Exacto! 'Senza' = sin.", "'Con' significa con.", "'Anche' significa también.", "'Più' significa más."], answer: 0, note: "'Senza' = sin." },
  { week: "S3", topic: "falsos_amigos", skill: "comprension", modes: ["normal"], prompt: "En el desayuno te pasan el 'burro'. ¿Qué es?", speak: "Passami il burro", phonetic: "PAS-sa-mi il BUR-ro", glossary: { passami: "pásame" }, options: ["La mantequilla", "Un burro", "El aceite", "La sal"], optionNotes: ["¡Bien! Clásico falso amigo: 'burro' = mantequilla.", "El animal burro se dice 'asino'.", "El aceite se dice 'olio'.", "La sal se dice 'sale'."], answer: 0, note: "'Burro' = mantequilla." },

  // S4: Bar, antro, shots, cigarro, encendedor y música
  { week: "S4", topic: "noche", skill: "produccion", modes: ["normal", "noche"], prompt: "Pides una ronda de 4 shots en la barra:", speak: "Ci fai quattro cicchetti?", phonetic: "chi FAI KUAT-tro chik-KET-ti", glossary: { cicchetti: "shots / caballitos", "ci fai": "¿nos pones?" }, options: ["Ci fai quattro cicchetti?", "Ci fai il conto?", "Dove sono le sigarette?", "Andiamo a dormire"], optionNotes: ["¡Eso! 'Cicchetti' (o 'shot') son los shots en la barra.", "Eso pide la cuenta, no shots.", "Eso pregunta dónde están los cigarros.", "Eso dice 'vámonos a dormir'."], answer: 0, note: "'Cicchetti' = shots." },
  { week: "S4", topic: "noche", skill: "comprension", modes: ["normal", "noche"], prompt: "Afuera del antro te dicen: 'Scusa, fumi? Hai un accendino?'. ¿Qué piden?", speak: "Scusa, fumi? Hai un accendino?", phonetic: "FU-mi? hai un at-chen-DI-no", glossary: { fumare: "fumar", accendino: "encendedor" }, options: ["¿Fumas? ¿Tienes un encendedor?", "¿Tienes fuego para cocinar?", "¿Quieres bailar?", "¿Te gusta esta canción?"], optionNotes: ["¡Exacto! 'Fumi?' = ¿fumas? y 'accendino' = encendedor.", "Incorrecto: no habla de cocinar.", "Bailar es 'ballare'.", "Canción es 'canzone'."], answer: 0, note: "'Accendino' = encendedor." },
  { week: "S4", topic: "noche", skill: "produccion", modes: ["normal", "noche"], prompt: "Sales a fumar y pides un cigarro para prender:", speak: "Hai una sigaretta da accendere?", phonetic: "u-na si-ga-RET-ta da at-CHEN-de-re", glossary: { sigaretta: "cigarro", accendere: "prender / encender" }, options: ["Hai una sigaretta da accendere?", "Hai un burro da mangiare?", "Hai una maglia larga?", "Hai un esame domani?"], optionNotes: ["¡Perfecto! 'Una sigaretta da accendere' = un cigarro para prender.", "Incorrecto: eso pide mantequilla para comer.", "Incorrecto: eso habla de una playera ancha.", "Incorrecto: eso habla de un examen."], answer: 0, note: "'Sigaretta' = cigarro, 'accendere' = prender." },
  { week: "S4", topic: "noche", skill: "produccion", modes: ["normal", "noche"], prompt: "Le preguntas a alguien en la fiesta qué le gusta tomar:", speak: "Cosa ti piace bere?", phonetic: "KO-za ti PIA-che BE-re", glossary: { "ti piace": "te gusta", bere: "tomar / beber" }, options: ["Cosa ti piace bere?", "Cosa ti piace mangiare?", "Dove vai a dormire?", "Quanto costa il biglietto?"], optionNotes: ["¡Bien! 'Bere' = tomar/beber.", "'Mangiare' es comer, no tomar.", "Eso pregunta dónde vas a dormir.", "Eso pregunta cuánto cuesta el boleto."], answer: 0, note: "'Cosa ti piace bere?' = ¿qué te gusta tomar?" },
  { week: "S4", topic: "noche", skill: "comprension", modes: ["normal", "noche"], prompt: "Dicen: 'Stasera andiamo in discoteca a ballare, c'è musica dal vivo!'. ¿Qué hay?", speak: "Andiamo in discoteca a ballare!", phonetic: "in dis-ko-TE-ka a bal-LA-re", glossary: { discoteca: "antro / club", ballare: "bailar", "musica dal vivo": "música en vivo" }, options: ["Van al antro a bailar y hay música en vivo", "Van a estudiar a la biblioteca", "Van a cenar pasta en casa", "Van a dormir temprano"], optionNotes: ["¡Exacto! 'Discoteca' = antro, 'ballare' = bailar, 'musica dal vivo' = música en vivo.", "Biblioteca es 'biblioteca'.", "Cenar es 'cenare'.", "Dormir es 'dormire'."], answer: 0, note: "'Discoteca / locale' = antro, 'ballare' = bailar." },

  // S5: Fútbol real y jerga de cancha
  { week: "S5", topic: "futbol", skill: "comprension", modes: ["normal", "cancha"], prompt: "En la cancha gritan 'Fuorigioco!'. ¿Qué marcaron?", speak: "Fuorigioco!", phonetic: "fuo-ri-YO-ko", glossary: { fuori: "fuera", gioco: "juego" }, options: ["Fuera de lugar", "Penal", "Tiro de esquina", "Falta"], optionNotes: ["¡Exacto! 'Fuorigioco' = fuera de lugar.", "Penal se dice 'rigore'.", "Tiro de esquina es 'calcio d'angolo'.", "Falta se dice 'fallo'."], answer: 0, note: "'Fuorigioco' = fuera de lugar." },
  { week: "S5", topic: "futbol", skill: "produccion", modes: ["normal", "cancha"], prompt: "Animas al equipo en pleno partido a meterle intensidad:", speak: "Dai raga, dai!", phonetic: "DAI RA-ga, DAI", glossary: { dai: "¡dale! / ¡venga!", raga: "chavos" }, options: ["Dai raga!", "Boh raga!", "Meno male!", "Che noia!"], optionNotes: ["¡Eso! 'Dai!' es '¡dale! / ¡venga!'.", "'Boh' significa 'ni idea'.", "'Meno male' significa 'menos mal'.", "'Che noia' significa 'qué flojera'."], answer: 0, note: "'Dai!' = ¡dale / venga!" },
  { week: "S5", topic: "futbol", skill: "comprension", modes: ["normal", "cancha"], prompt: "El partido quedó 2-2. En italiano eso es un:", speak: "È finita in pareggio", phonetic: "pa-RED-yo", glossary: { "è finita": "terminó" }, options: ["Pareggio (empate)", "Rigore (penal)", "Sconfitta (derrota)", "Vittoria (victoria)"], optionNotes: ["¡Bien! 'Pareggio' = empate.", "'Rigore' = penal.", "'Sconfitta' = derrota.", "'Vittoria' = victoria."], answer: 0, note: "Pareggio = empate." },
  { week: "S5", topic: "futbol", skill: "produccion", modes: ["normal", "cancha"], prompt: "Preguntas a qué equipo le va tu amigo italiano:", speak: "Per che squadra tifi?", phonetic: "per ke SKUAD-ra TI-fi", glossary: { squadra: "equipo", tifare: "irle a un equipo" }, options: ["Per che squadra tifi?", "Chi è l'arbitro?", "Dov'è il pallone?", "Quanto dura?"], optionNotes: ["¡Correcto! 'Tifare per una squadra' = irle a un equipo.", "Eso pregunta quién es el árbitro.", "Eso pregunta dónde está el balón.", "Eso pregunta cuánto dura."], answer: 0, note: "'Per che squadra tifi?' = ¿a qué equipo le vas?" },
  { week: "S5", topic: "futbol", skill: "produccion", modes: ["normal", "cancha"], prompt: "El balón pega en los dos postes y sale. Sueltas '¡Qué mala suerte!':", speak: "Che sfiga!", phonetic: "ke SFI-ga", glossary: { sfiga: "mala suerte" }, options: ["Che sfiga!", "Che figata!", "Ci siamo!", "In bocca al lupo!"], optionNotes: ["¡Exacto! 'Che sfiga!' = ¡qué mala suerte!", "'Che figata!' es lo opuesto: ¡qué chingón!", "'Ci siamo!' significa ¡ya estamos listos!", "'In bocca al lupo!' es para desear suerte antes."], answer: 0, note: "'Che sfiga!' = ¡qué mala suerte!" },

  // S6: Universidad, chisme y memes
  { week: "S6", topic: "cotidiano", skill: "comprension", modes: ["normal", "noche"], prompt: "Tu amiga dice: 'Ti devo raccontare un pettegolezzo assurdo!'. ¿Qué quiere contarte?", speak: "Ti devo raccontare un pettegolezzo!", phonetic: "pet-te-go-LET-tso", glossary: { raccontare: "contar", pettegolezzo: "chisme / gossip" }, options: ["Un chisme buenísimo", "Una tarea difícil", "Un problema del tren", "Una receta de cocina"], optionNotes: ["¡Bien! 'Pettegolezzo' (o 'gossip') = chisme.", "Tarea es 'compito'.", "Tren es 'treno'.", "Receta es 'ricetta'."], answer: 0, note: "'Pettegolezzo' = chisme." },
  { week: "S6", topic: "cotidiano", skill: "comprension", modes: ["normal", "noche"], prompt: "Te mandan una imagen y escriben: 'Questo meme mi fa morire!'. ¿Qué dicen?", speak: "Questo meme mi fa morire!", phonetic: "KUES-to ME-me mi fa mo-RI-re", glossary: { meme: "meme (se lee 'me-me')", "mi fa morire": "me mata de risa" }, options: ["¡Este meme me mata de risa!", "Este mensaje es urgente", "Borra este archivo", "No entiendo nada"], optionNotes: ["¡Exacto! 'Mi fa morire' = me mata de risa (y 'meme' se lee 'me-me').", "Urgente es 'urgente'.", "Borrar es 'cancellare'.", "No entiendo es 'non capisco'."], answer: 0, note: "'Mi fa morire!' = ¡me mata de risa!" },
  { week: "S6", topic: "cotidiano", skill: "comprension", modes: ["normal", "noche"], prompt: "Si alguien dice 'Che sbatti!' y 'Ho fatto una figuraccia!', significa:", speak: "Che sbatti! Ho fatto una figuraccia!", phonetic: "ke ZBAT-ti! fi-gu-RAT-cha", glossary: { sbatti: "flojera / hueva", figuraccia: "oso / papelón" }, options: ["¡Qué flojera! / ¡Hice un oso!", "¡Qué energía! / ¡Qué éxito!", "¡Qué barato! / ¡Qué rico!", "¡Qué rápido! / ¡Qué fácil!"], optionNotes: ["¡Correcto! 'Sbatti' = hueva/flojera y 'figuraccia' = hacer el oso.", "Incorrecto: expresa fastidio y pena.", "Incorrecto: no habla de precio ni comida.", "Incorrecto: es todo lo contrario."], answer: 0, note: "'Sbatti' = flojera, 'figuraccia' = oso." },
  { week: "S6", topic: "estudiantes", skill: "produccion", modes: ["normal", "noche"], prompt: "Hoy no entran a clase para ir por café ('saltarse la clase'):", speak: "Oggi saltiamo lezione", phonetic: "sal-TIA-mo le-TSIO-ne", glossary: { lezione: "clase" }, options: ["Saltiamo lezione", "Facciamo il ponte", "Sgobbiare tanto", "Bocciamo l'esame"], optionNotes: ["¡Eso! 'Saltare lezione' = irse de pinta / saltarse clase.", "'Fare il ponte' es hacer puente de días festivos.", "'Sgobbare' es estudiar durísimo.", "'Bocciare' es reprobar un examen."], answer: 0, note: "'Saltare lezione' = saltarse clase." },
  { week: "S6", topic: "estudiantes", skill: "comprension", modes: ["normal"], prompt: "Un compañero te pide 'gli appunti' de ayer. ¿Qué necesita?", speak: "Mi passi gli appunti?", phonetic: "li ap-PUN-ti", glossary: { appunti: "apuntes" }, options: ["Los apuntes", "Las fotocopias", "La tarea", "El examen"], optionNotes: ["¡Bien! 'Gli appunti' = los apuntes.", "Fotocopias es 'fotocopie'.", "Tarea es 'compito'.", "Examen es 'esame'."], answer: 0, note: "'Appunti' = apuntes." },

  // S7: Partículas comodín Ci y Ne
  { week: "S7", topic: "gramatica", skill: "produccion", modes: ["normal", "noche"], prompt: "Te preguntan '¿Cuántos shots quieres?' y respondes 'De esos quiero dos' usando NE:", speak: "Ne voglio due", phonetic: "ne VO-lio DU-e", glossary: { ne: "de eso / de esos" }, options: ["Ne voglio due", "Ci voglio due", "Lo voglio due", "Mi voglio due"], optionNotes: ["¡Exacto! Siempre que dices cantidad de algo ('dos de esos'), se usa 'Ne'.", "'Ci' indica lugar o idea, no cantidad.", "'Lo' es singular masculino ('lo quiero').", "'Mi' significa 'me'."], answer: 0, note: "'Ne' es obligatorio al responder con cantidades." },
  { week: "S7", topic: "jerga", skill: "produccion", modes: ["normal", "noche"], prompt: "Arman plan para salir y dices '¡Me late / Va!':", speak: "Ci sta! Andiamo!", phonetic: "chi STA! an-DIA-mo", glossary: { "ci sta": "me late / tiene sentido" }, options: ["Ci sta!", "Ne sta!", "Che noia!", "Mica tanto"], optionNotes: ["¡Eso! 'Ci sta!' = me late / va.", "'Ne sta' no existe.", "'Che noia' es qué flojera.", "'Mica tanto' es no tanto."], answer: 0, note: "'Ci sta!' = me late." },
  { week: "S7", topic: "jerga", skill: "produccion", modes: ["normal", "noche"], prompt: "Te invitan a jugar o a la fiesta y dices '¡Le entro!':", speak: "Ci sto!", phonetic: "chi STO", glossary: { "ci sto": "le entro / me apunto" }, options: ["Ci sto!", "Ne sto!", "Boh!", "Fa niente!"], optionNotes: ["¡Bien! 'Ci sto!' = ¡yo le entro! / ¡me apunto!", "'Ne sto' es incorrecto.", "'Boh' significa ni idea.", "'Fa niente' es no pasa nada."], answer: 0, note: "'Ci sta' (me late) vs 'Ci sto' (yo le entro)." },
  { week: "S7", topic: "jerga", skill: "comprension", modes: ["normal", "noche"], prompt: "Te preguntan 'Sei stanco?' y respondes 'Mica tanto!'. ¿Qué dijiste?", speak: "Mica tanto!", phonetic: "MI-ka TAN-to", glossary: { stanco: "cansado", mica: "para nada / ni" }, options: ["Para nada / no tanto", "Muchísimo", "Un poquito", "Siempre"], optionNotes: ["¡Correcto! 'Mica' niega o suaviza: 'para nada / no tanto'.", "Muchísimo sería 'tantissimo'.", "Un poquito es 'un pochino'.", "Siempre es 'sempre'."], answer: 0, note: "'Mica tanto' = no tanto / para nada." },
  { week: "S7", topic: "jerga", skill: "comprension", modes: ["normal", "noche"], prompt: "Cuando alguien suelta 'Non ci posso credere!', expresa:", speak: "Non ci posso credere!", phonetic: "non chi POS-so KRE-de-re", glossary: { credere: "creer" }, options: ["¡No me la puedo creer!", "No te creo nada", "No puedo ir", "No importa"], optionNotes: ["¡Exacto! Expresión de asombro total.", "Eso sería 'Non ti credo'.", "Eso sería 'Non posso andare'.", "Eso sería 'Non importa'."], answer: 0, note: "'Non ci posso credere!' = ¡no me la puedo creer!" },

  // S8: Pasado próximo y verbos -isc-
  { week: "S8", topic: "gramatica", skill: "produccion", modes: ["normal", "noche"], prompt: "Dices en pasado: 'Ayer tomé dos cervezas' (bere → bevuto):", speak: "Ieri ho bevuto due birre", phonetic: "IE-ri ho be-VU-to DU-e BIR-re", glossary: { ieri: "ayer", bevuto: "tomado / bebido" }, options: ["Ho bevuto", "Sono bevuto", "Ho bereto", "Bevuvo"], optionNotes: ["¡Exacto! 'Bere' usa 'avere' y su participio irregular es 'bevuto'.", "'Bere' no es verbo de movimiento, así que no usa 'sono'.", "'Bereto' no existe.", "'Bevuvo' era pretérito imperfecto ('bebía')."], answer: 0, note: "Ho bevuto = tomé / bebí." },
  { week: "S8", topic: "gramatica", skill: "produccion", modes: ["normal", "noche"], prompt: "Dices en pasado con movimiento: 'Ayer fuimos al antro' (andare):", speak: "Ieri siamo andati in discoteca", phonetic: "IE-ri SIA-mo an-DA-ti", glossary: { andati: "idos / fuimos" }, options: ["Siamo andati", "Abbiamo andato", "Siamo andato", "Andavamo"], optionNotes: ["¡Bien! Movimiento con 'noi' usa 'essere' + plural: 'siamo andati'.", "Andare nunca usa 'avere'.", "Falta concordar el plural ('andati', no singular 'andato').", "Eso es imperfecto ('íbamos')."], answer: 0, note: "Movimiento + nosotros = 'siamo andati'." },
  { week: "S8", topic: "gramatica", skill: "produccion", modes: ["normal"], prompt: "Verbo con -isc- (capire): 'Disculpa, no entiendo cuando hablas rápido':", speak: "Scusa, non capisco", phonetic: "non ka-PIS-ko", glossary: { capire: "entender" }, options: ["Non capisco", "Non capo", "Non capiamo", "Non capisce"], optionNotes: ["¡Correcto! 'Io capisco' lleva el escudo -isc-.", "'Capo' significa jefe, no 'yo entiendo'.", "'Capiamo' es 'nosotros entendemos'.", "'Capisce' es 'él/ella entiende'."], answer: 0, note: "Io capisco, tu capisci, lui capisce." },
  { week: "S8", topic: "gramatica", skill: "produccion", modes: ["normal", "cancha"], prompt: "Verbo con -isc- (finire) en 'nosotros': 'Terminamos el partido y vamos al bar':", speak: "Finiamo la partita", phonetic: "fi-NIA-mo la par-TI-ta", glossary: { finire: "terminar" }, options: ["Finiamo", "Finischiamo", "Finisco", "Finiscono"], optionNotes: ["¡Eso! En 'noi' desaparece el -isc-: 'Finiamo'.", "'Finischiamo' no existe; 'noi' nunca lleva -isc-.", "'Finisco' es 'yo termino'.", "'Finiscono' es 'ellos terminan'."], answer: 0, note: "En 'noi' y 'voi' nunca se pone -isc-." },
  { week: "S8", topic: "gramatica", skill: "produccion", modes: ["normal", "cancha"], prompt: "Participio irregular de 'vedere': '¿Viste qué gol metió?'", speak: "Hai visto che gol ha fatto?", phonetic: "hai VIS-to ke GOL", glossary: { visto: "visto" }, options: ["Hai visto", "Sei visto", "Hai veduto", "Vedevi"], optionNotes: ["¡Perfecto! 'Vedere' en pasado hablado es 'hai visto'.", "Vedere usa 'avere', no 'essere'.", "'Veduto' suena anticuado; en la calle se dice 'visto'.", "Eso es 'veías'."], answer: 0, note: "Hai visto = viste / has visto." },

  // S9: Falsos amigos y pronunciación fina
  { week: "S9", topic: "falsos_amigos", skill: "comprension", modes: ["normal"], prompt: "En la tienda dicen 'Questa maglia è troppo larga'. ¿Cómo queda?", speak: "È troppo larga", phonetic: "è TROP-po LAR-ga", glossary: { maglia: "playera", troppo: "demasiado" }, options: ["Demasiado ancha/holgada", "Demasiado larga de altura", "Muy apretada", "Muy cara"], optionNotes: ["¡Bien! 'Largo' en italiano = ancho.", "Largo de longitud se dice 'lungo'.", "Apretada se dice 'stretta'.", "Cara se dice 'cara / costosa'."], answer: 0, note: "'Largo' = ancho, 'lungo' = largo." },
  { week: "S9", topic: "falsos_amigos", skill: "comprension", modes: ["normal", "cancha"], prompt: "Al salir dicen 'Prendi la tua roba'. ¿Qué agarras?", speak: "Prendi la tua roba", phonetic: "PREN-di la TU-a RO-ba", glossary: { prendi: "agarra / toma" }, options: ["Tus cosas / pertenencias", "Solo tu ropa", "Tu balón", "Tu bebida"], optionNotes: ["¡Exacto! 'Roba' = cosas en general (mochila, llaves, ropa).", "Ropa se dice 'vestiti'.", "Balón es 'pallone'.", "Bebida es 'bibita / drink'."], answer: 0, note: "'Roba' = cosas." },
  { week: "S9", topic: "pronunciacion", skill: "produccion", modes: ["normal"], prompt: "¿Cómo suena la 'c' en 'calcio' y 'ci vediamo'?", speak: "Calcio, ci vediamo", phonetic: "KAL-cho, chi ve-DIA-mo", options: ["Como 'ch' en español (kalcho / chi)", "Como 'k' fuerte", "Como 's' suave", "Es muda"], optionNotes: ["¡Correcto! C + E/I suena como 'CH'.", "Para que suene 'K' necesita H ('che', 'chi').", "Incorrecto: no suena 's'.", "Incorrecto: siempre se pronuncia."], answer: 0, note: "CE/CI = che/chi." },
  { week: "S9", topic: "pronunciacion", skill: "produccion", modes: ["normal"], prompt: "¿Cómo suena 'gn' en 'bagno' y 'gli' en 'maglia'?", speak: "Bagno, maglia", phonetic: "BA-ño, MA-lia", options: ["'gn' como Ñ y 'gli' como LL suave", "Letra por letra", "Como G fuerte", "Son mudas"], optionNotes: ["¡Exacto! GN = Ñ, GLI = LL.", "Incorrecto: forman un solo sonido palatal.", "Incorrecto: no es G fuerte.", "Incorrecto: sí suenan."], answer: 0, note: "GN = Ñ, GLI = LL." },
  { week: "S9", topic: "falsos_amigos", skill: "comprension", modes: ["normal"], prompt: "Te piden 'la tua firma' y luego 'una tavola per quattro'. ¿Qué son?", speak: "La firma e la tavola", phonetic: "FIR-ma / TA-vo-la", options: ["Tu rúbrica/firma y una mesa", "Tu empresa y una tabla", "Tu foto y una silla", "Tu teléfono y la cuenta"], optionNotes: ["¡Bien! 'Firma' = rúbrica y 'tavola' = mesa.", "Empresa se dice 'azienda'.", "Silla es 'sedia'.", "Cuenta es 'conto'."], answer: 0, note: "'Firma' = rúbrica, 'tavola' = mesa." },

  // S10: Fluidez total: calle, fiesta y cancha
  { week: "S10", topic: "jerga", skill: "produccion", modes: ["normal", "noche"], prompt: "Tu amigo tiene examen mañana. Le deseas suerte:", speak: "In bocca al lupo!", phonetic: "in BOK-ka al LU-po", options: ["In bocca al lupo!", "Fa niente!", "Che noia!", "Che ne so?"], optionNotes: ["¡Eso! 'In bocca al lupo!' es la forma clásica de desear suerte (se responde 'Crepi!').", "'Fa niente' significa no pasa nada.", "'Che noia' es qué aburrimiento.", "'Che ne so' es ¿qué sé yo?"], answer: 0, note: "Se responde 'Crepi il lupo!'." },
  { week: "S10", topic: "jerga", skill: "produccion", modes: ["normal", "noche"], prompt: "Ya mueres de ganas de que llegue la fiesta del sábado:", speak: "Non vedo l'ora!", phonetic: "non VE-do LO-ra", options: ["Non vedo l'ora!", "Non ci siamo!", "Fa niente!", "Mica tanto!"], optionNotes: ["¡Exacto! 'Non vedo l'ora!' = muero de ganas.", "'Non ci siamo' es 'no vamos bien'.", "'Fa niente' es no pasa nada.", "'Mica tanto' es no tanto."], answer: 0, note: "'Non vedo l'ora!' = muero de ganas." },
  { week: "S10", topic: "noche", skill: "comprension", modes: ["normal", "noche"], prompt: "En la fiesta te cuentan el chisme: 'Stavano limonando in pista!'. ¿Qué hacían?", speak: "Stavano limonando in pista!", phonetic: "li-mo-NAN-do in PIS-ta", glossary: { limonare: "fajar / besarse" }, options: ["Se estaban besando / fajando en la pista", "Estaban tomando limonada", "Estaban peleando", "Estaban limpiando"], optionNotes: ["¡Bien! 'Limonare' es besarse apasionadamente.", "Limonada es 'limonata'.", "Pelear es 'litigare'.", "Limpiar es 'pulire'."], answer: 0, note: "'Limonare' = fajar / besarse." },
  { week: "S10", topic: "jerga", skill: "produccion", modes: ["normal", "noche"], prompt: "Alguien tira tu bebida sin querer y te pide perdón. Le quitas importancia:", speak: "Tranquillo, fa niente!", phonetic: "tran-KUIL-lo, fa NIEN-te", options: ["Fa niente!", "Che palle!", "Non vale!", "Mica vero!"], optionNotes: ["¡Correcto! 'Fa niente!' = no pasa nada, tranquilo.", "'Che palle' es qué fastidio.", "'Non vale' es no se vale.", "'Mica vero' es no es cierto."], answer: 0, note: "'Fa niente!' = no pasa nada." },
  { week: "S10", topic: "jerga", skill: "produccion", modes: ["normal", "cancha", "noche"], prompt: "Te piden el último penal o el último shot y dices con confianza '¡Va, le entro!':", speak: "Ci sto, lo tiro io!", phonetic: "chi STO, lo TI-ro IO", glossary: { "lo tiro io": "lo tiro yo" }, options: ["Ci sto, lo tiro io!", "Boh, che ne so?", "Che noia!", "Mica tanto!"], optionNotes: ["¡Crack! 'Ci sto, lo tiro io!' = ¡va, le entro, lo tiro yo!", "'Boh' es ni idea.", "'Che noia' es qué flojera.", "'Mica tanto' es no tanto."], answer: 0, note: "Dominas S10." }
];

const BUILDER_SEEDS = [
  { week: "S1", topic: "saludos", modes: ["normal", "noche"], sceneSvg: `<svg viewBox="0 0 240 74" width="100%" height="74"><rect width="240" height="74" rx="12" fill="#1e293b"/><text x="18" y="48" font-size="28">🌙 👋 🍝</text><text x="12" y="18" fill="#38bdf8" font-size="11" font-weight="bold">SALUDAR DE NOCHE (8 PM)</text></svg>`, prompt: "Arma y conjuga: 'Buenas noches chavos, ¿todo bien?'", speak: "Buonasera raga tutto bene", phonetic: "buo-na-SE-ra RA-ga TUT-to BE-ne", glossary: { raga: "chavos / banda" }, targetTokens: ["Buonasera", "raga", "tutto", "bene"], extraTokens: ["Buongiorno", "male"], note: "De noche siempre 'Buonasera'." },
  { week: "S2", topic: "verbos", modes: ["normal", "cancha"], sceneSvg: `<svg viewBox="0 0 240 74" width="100%" height="74"><rect width="240" height="74" rx="12" fill="#064e3b"/><circle cx="70" cy="42" r="8" fill="#ffffff"><animate attributeName="cx" values="70;165;70" dur="2.2s" repeatCount="indefinite"/></circle><text x="12" y="18" fill="#a7f3d0" font-size="11" font-weight="bold">⚽ STASERA · NOI (AVERE)</text></svg>`, prompt: "Arma y conjuga 'avere': 'Nosotros tenemos un partido esta noche'", speak: "Noi abbiamo una partita stasera", phonetic: "noi ab-BIA-mo u-na par-TI-ta sta-SE-ra", glossary: { partita: "partido", stasera: "esta noche" }, targetTokens: ["Noi", "abbiamo", "una", "partita", "stasera"], extraTokens: ["siamo", "hanno"], note: "'Noi' usa 'abbiamo' (tenemos)." },
  { week: "S3", topic: "verbos", modes: ["normal", "noche"], sceneSvg: `<svg viewBox="0 0 240 74" width="100%" height="74"><rect width="240" height="74" rx="12" fill="#1e1b4b"/><text x="20" y="48" font-size="28">🚶‍♂️ ➔ 🍻</text><text x="12" y="18" fill="#c7d2fe" font-size="11" font-weight="bold">🍻 IO (ANDARE) AL BAR</text></svg>`, prompt: "Arma y conjuga 'andare': 'Yo voy al bar con amigos'", speak: "Io vado al bar con amici", phonetic: "IO VA-do al bar kon a-MI-chi", glossary: { amici: "amigos" }, targetTokens: ["Io", "vado", "al", "bar", "con", "amici"], extraTokens: ["ando", "vai"], note: "Yo voy = 'Io vado'." },
  { week: "S4", topic: "noche", modes: ["normal", "noche"], sceneSvg: `<svg viewBox="0 0 240 74" width="100%" height="74"><rect width="240" height="74" rx="12" fill="#3b0764"/><text x="20" y="48" font-size="28">🚬 🔥 ❓</text><text x="12" y="18" fill="#f3e8ff" font-size="11" font-weight="bold">AFUERA DEL ANTRO · CIGARRO Y FUEGO</text></svg>`, prompt: "Arma la pregunta: 'Disculpa, ¿tienes un encendedor para prender?'", speak: "Scusa hai un accendino da accendere", phonetic: "SKU-za hai un at-chen-DI-no da at-CHEN-de-re", glossary: { accendino: "encendedor", accendere: "prender" }, targetTokens: ["Scusa", "hai", "un", "accendino", "da", "accendere"], extraTokens: ["ho", "hanno"], note: "Tú tienes = 'tu hai'; encendedor = 'accendino'." },
  { week: "S4", topic: "noche", modes: ["normal", "noche"], sceneSvg: `<svg viewBox="0 0 240 74" width="100%" height="74"><rect width="240" height="74" rx="12" fill="#4c1d95"/><text x="20" y="48" font-size="28">🥃 🥃 💃</text><text x="12" y="18" fill="#ddd6fe" font-size="11" font-weight="bold">SHOTS Y PISTA DE BAILE</text></svg>`, prompt: "Arma la frase: 'Tomamos dos shots y vamos a bailar'", speak: "Prendiamo due cicchetti e andiamo a ballare", phonetic: "pren-DIA-mo DU-e chik-KET-ti e an-DIA-mo a bal-LA-re", glossary: { cicchetti: "shots", ballare: "bailar" }, targetTokens: ["Prendiamo", "due", "cicchetti", "e", "andiamo", "a", "ballare"], extraTokens: ["Prendo", "Vado"], note: "Nosotros = 'Prendiamo' + 'andiamo'." },
  { week: "S5", topic: "futbol", modes: ["normal", "cancha"], sceneSvg: `<svg viewBox="0 0 240 74" width="100%" height="74"><rect width="240" height="74" rx="12" fill="#065f46"/><circle cx="90" cy="48" r="8" fill="#fbbf24"><animate attributeName="cx" values="90;195" dur="1.4s" repeatCount="indefinite"/></circle><text x="12" y="18" fill="#fef08a" font-size="11" font-weight="bold">🥅 ¡GOLAZO AL ÁNGULO!</text></svg>`, prompt: "Arma la reacción: '¡Qué gol, eres un fenómeno!'", speak: "Che gol sei un fenomeno", phonetic: "ke GOL sei un fe-NO-me-no", targetTokens: ["Che", "gol", "sei", "un", "fenomeno"], extraTokens: ["è", "siamo"], note: "Tú eres = 'tu sei'." },
  { week: "S6", topic: "cotidiano", modes: ["normal", "noche"], sceneSvg: `<svg viewBox="0 0 240 74" width="100%" height="74"><rect width="240" height="74" rx="12" fill="#312e81"/><text x="20" y="48" font-size="28">🤫 💬 😂</text><text x="12" y="18" fill="#c7d2fe" font-size="11" font-weight="bold">HORA DEL CHISME (DOVERE)</text></svg>`, prompt: "Arma y conjuga 'dovere': 'Te tengo que contar un chisme'", speak: "Ti devo raccontare un pettegolezzo", phonetic: "ti DE-vo rak-kon-TA-re un pet-te-go-LET-tso", glossary: { raccontare: "contar", pettegolezzo: "chisme" }, targetTokens: ["Ti", "devo", "raccontare", "un", "pettegolezzo"], extraTokens: ["devi", "mangiare"], note: "Yo debo = 'io devo'." },
  { week: "S7", topic: "gramatica", modes: ["normal", "noche"], sceneSvg: `<svg viewBox="0 0 240 74" width="100%" height="74"><rect width="240" height="74" rx="12" fill="#0f172a"/><text x="20" y="48" font-size="28">🥃 ✌️ 🎯</text><text x="12" y="18" fill="#38bdf8" font-size="11" font-weight="bold">PARTÍCULA NE (CANTIDAD)</text></svg>`, prompt: "Usa NE para cantidad: '¿Shots? De esos quiero dos'", speak: "Cicchetti? Ne voglio due", phonetic: "chik-KET-ti? ne VO-lio DU-e", glossary: { ne: "de esos" }, targetTokens: ["Cicchetti?", "Ne", "voglio", "due"], extraTokens: ["Ci", "Vogliamo"], note: "'Ne' reemplaza 'de shots'." },
  { week: "S8", topic: "gramatica", modes: ["normal", "noche"], sceneSvg: `<svg viewBox="0 0 240 74" width="100%" height="74"><rect width="240" height="74" rx="12" fill="#1e293b"/><text x="20" y="48" font-size="28">⏪ 🍻 🕺</text><text x="12" y="18" fill="#34d399" font-size="11" font-weight="bold">PASADO PRÓXIMO (ESSERE)</text></svg>`, prompt: "Pasa a pasado: 'Ayer fuimos al antro juntos'", speak: "Ieri siamo andati in discoteca insieme", phonetic: "IE-ri SIA-mo an-DA-ti in dis-ko-TE-ka in-SIE-me", targetTokens: ["Ieri", "siamo", "andati", "in", "discoteca", "insieme"], extraTokens: ["abbiamo", "andato"], note: "Movimiento + nosotros = 'siamo andati'." },
  { week: "S9", topic: "pronunciacion", modes: ["normal"], sceneSvg: `<svg viewBox="0 0 240 74" width="100%" height="74"><rect width="240" height="74" rx="12" fill="#1e293b"/><text x="20" y="48" font-size="28">👕 🚿 🔤</text><text x="12" y="18" fill="#fbbf24" font-size="11" font-weight="bold">SONIDOS GLI (LL) Y GN (Ñ)</text></svg>`, prompt: "Arma la frase: 'Agarro mi playera y voy al baño'", speak: "Prendo la mia maglia e vado in bagno", phonetic: "PREN-do la MI-a MA-lia e VA-do in BA-ño", targetTokens: ["Prendo", "la", "mia", "maglia", "e", "vado", "in", "bagno"], extraTokens: ["malia", "ando"], note: "'maglia' (gli = ll) y 'bagno' (gn = ñ)." },
  { week: "S10", topic: "noche", modes: ["normal", "noche"], sceneSvg: `<svg viewBox="0 0 240 74" width="100%" height="74"><rect width="240" height="74" rx="12" fill="#312e81"/><text x="20" y="48" font-size="28">🎧 🎸 🌃</text><text x="12" y="18" fill="#e0e7ff" font-size="11" font-weight="bold">NOCHE COMPLETA DE FIESTA</text></svg>`, prompt: "Arma la frase: 'Esta noche hay música en vivo en el club'", speak: "Stasera c'è musica dal vivo al locale", phonetic: "sta-SE-ra chè MU-zi-ka dal VI-vo al lo-KA-le", glossary: { "musica dal vivo": "música en vivo", locale: "club / antro" }, targetTokens: ["Stasera", "c'è", "musica", "dal", "vivo", "al", "locale"], extraTokens: ["ci sono", "domani"], note: "Hay (singular) = 'c'è'." }
];

// Generador determinista de los 500 ejercicios únicos (S1-S10 x N1-N5 x 10)
function buildFull500Catalog() {
  const catalog = [];
  const subIds = ["N1", "N2", "N3", "N4", "N5"];

  WEEKS_PLAN.forEach((weekObj, wIdx) => {
    const wId = weekObj.id;
    const weekSeeds = BASE_SEEDS.filter((s) => s.week === wId);
    const prevSeeds = BASE_SEEDS.filter((s) => s.week !== wId);
    const weekBuilders = BUILDER_SEEDS.filter((b) => b.week === wId);
    const allBuilders = BUILDER_SEEDS;

    subIds.forEach((subId, sIdx) => {
      for (let qNum = 0; qNum < 10; qNum++) {
        const uniqueId = `${wId}_${subId}_${qNum + 1}`;
        const seedIdx = (sIdx * 3 + qNum) % weekSeeds.length;
        const base = weekSeeds[seedIdx];

        // En N4 y en 3 preguntas de N5 metemos ejercicios dinámicos de armar oración / conjugar
        const useBuilder =
          (subId === "N4" && qNum % 2 === 0) ||
          (subId === "N5" && qNum % 3 === 0);

        if (useBuilder) {
          const bPool = weekBuilders.length > 0 ? weekBuilders : allBuilders;
          const bSeed = bPool[(qNum + wIdx + sIdx) % bPool.length];
          catalog.push({
            id: uniqueId,
            level: subId,
            week: wId,
            subLevel: subId,
            topic: bSeed.topic,
            type: "sentence_builder",
            skill: "produccion",
            modes: bSeed.modes,
            sceneSvg: bSeed.sceneSvg,
            prompt: `[${wId}·${subId} #${qNum + 1}] ${bSeed.prompt}`,
            speak: bSeed.speak,
            phonetic: bSeed.phonetic,
            glossary: bSeed.glossary || {},
            targetTokens: bSeed.targetTokens,
            extraTokens: bSeed.extraTokens,
            options: [bSeed.speak],
            optionNotes: [bSeed.note],
            answer: 0,
            note: bSeed.note
          });
          continue;
        }

        // Variación progresiva según el sub-nivel N1..N5 para que nunca se repita idéntica
        let itemSource = base;
        let promptPrefix = "";

        if (subId === "N1") {
          promptPrefix = `Vocabulario clave · `;
        } else if (subId === "N2") {
          promptPrefix = `En situación real · `;
        } else if (subId === "N3") {
          promptPrefix = `Foco en mecánica · `;
        } else if (subId === "N4") {
          promptPrefix = `Producción rápida · `;
        } else if (subId === "N5") {
          // Jefe de semana: combina la semana actual con retos de semanas previas
          if (qNum >= 6 && prevSeeds.length > 0) {
            itemSource = prevSeeds[(wIdx * 7 + qNum) % prevSeeds.length];
            promptPrefix = `👑 Reto Jefe (Repaso cruzado) · `;
          } else {
            promptPrefix = `👑 Reto Jefe ${wId} · `;
          }
        }

        // En preguntas pares de N2/N4 invertimos a modo "¿Cómo suena / qué respondes?" si aplica
        const isAudioChallenge = (subId === "N2" || subId === "N5") && qNum % 3 === 1 && itemSource.skill === "comprension";

        catalog.push({
          id: uniqueId,
          level: subId,
          week: wId,
          subLevel: subId,
          topic: itemSource.topic,
          type: "mcq",
          skill: isAudioChallenge ? "comprension" : itemSource.skill,
          modes: itemSource.modes,
          prompt: `${promptPrefix}${itemSource.prompt}`,
          speak: itemSource.speak,
          phonetic: itemSource.phonetic,
          glossary: itemSource.glossary || {},
          options: itemSource.options,
          optionNotes: itemSource.optionNotes,
          answer: itemSource.answer,
          note: itemSource.note
        });
      }
    });
  });

  // Módulo Parolacce (solo comprensión + sustitutos seguros)
  const parolacceItems = [
    { id: "par_01", level: "PAROLACCE", week: "S5", subLevel: "N1", topic: "parolacce", type: "mcq", skill: "comprension", modes: ["parolacce"], isVulgar: true, prompt: "En la cancha un rival falla un gol solo y grita 'Cazzo!'. ¿Qué expresó y qué sustituto seguro usas tú?", speak: "Cavolo! Che sfiga!", phonetic: "KA-vo-lo! ke SFI-ga", options: ["Expresó rabia/frustración; tú dices 'Cavolo!' o 'Porca miseria!'", "Te insultó a ti; tú respondes 'Grazie'", "Pidió cambio; tú dices 'Va bene'", "Celebró el gol; tú dices 'Grande!'"], optionNotes: ["¡Exacto! 'Cazzo' es interjección de enojo; tus sustitutos seguros son 'Cavolo!' o 'Mannaggia!'.", "Incorrecto: no es un insulto dirigido a ti.", "Incorrecto: no pide cambio.", "Incorrecto: es frustración por fallar."], answer: 0, note: "Usa 'Cavolo!' o 'Mannaggia!'." },
    { id: "par_02", level: "PAROLACCE", week: "S5", subLevel: "N1", topic: "parolacce", type: "mcq", skill: "comprension", modes: ["parolacce"], isVulgar: true, prompt: "Un compañero dice 'Che palle, piove!'. ¿Qué quiere decir?", speak: "Che palle!", phonetic: "ke PAL-le", glossary: { piove: "llueve" }, options: ["¡Qué flojera / qué fastidio, está lloviendo!", "¡Qué buenos balones!", "¡Qué emoción!", "¡Vamos a jugar!"], optionNotes: ["¡Bien! 'Che palle' = qué hueva / fastidio (versión limpia: 'Che noia!').", "Falso amigo: aquí no habla de balones.", "Incorrecto: expresa fastidio.", "Incorrecto: se queja de la lluvia."], answer: 0, note: "Versión limpia: 'Che noia!'." },
    { id: "par_03", level: "PAROLACCE", week: "S5", subLevel: "N1", topic: "parolacce", type: "mcq", skill: "comprension", modes: ["parolacce"], isVulgar: true, prompt: "Alguien te grita 'Che cazzo fai?!'. ¿Qué te reclama?", speak: "Ma dai, che fai?!", phonetic: "ma DAI, ke FAI", options: ["'¿Qué demonios haces?!' (reclamo por una jugada)", "'¿Cómo te llamas?'", "'¿Quieres agua?'", "'¡Buen pase!'"], optionNotes: ["¡Exacto! Reclamo fuerte; tú puedes decir 'Ma dai, che fai?!' sin grosería.", "Incorrecto: nombre es 'Come ti chiami?'.", "Incorrecto: agua es 'acqua'.", "Incorrecto: es un reclamo."], answer: 0, note: "Versión limpia: 'Ma dai, che fai?!'." },
    { id: "par_04", level: "PAROLACCE", week: "S5", subLevel: "N1", topic: "parolacce", type: "mcq", skill: "comprension", modes: ["parolacce"], isVulgar: true, prompt: "Si escuchas 'Non rompere!', ¿qué te piden?", speak: "Non rompere!", phonetic: "non ROM-pe-re", options: ["Que no molestes / no estés fregando", "Que no rompas el balón", "Que corras más rápido", "Que pases la pelota"], optionNotes: ["¡Correcto! Corto de 'non rompere le palle' = no molestes.", "Incorrecto: no habla del balón.", "Incorrecto: correr es 'correre'.", "Incorrecto: pasar es 'passare'."], answer: 0, note: "'Non rompere!' = no molestes." },
    { id: "par_05", level: "PAROLACCE", week: "S5", subLevel: "N1", topic: "parolacce", type: "mcq", skill: "produccion", modes: ["parolacce", "cancha"], isVulgar: false, prompt: "Sustituto seguro: fallas un pase fácil y quieres soltar una exclamación apta para todo público:", speak: "Mannaggia! Porca miseria!", phonetic: "man-NAD-ya! POR-ka mi-ZE-ria", options: ["Mannaggia! / Porca miseria!", "Buonasera!", "Figurati!", "In bocca al lupo!"], optionNotes: ["¡Eso! Suenan 100% italianos y cero ofensivos.", "Eso es un saludo de noche.", "Eso significa 'de nada'.", "Eso desea buena suerte."], answer: 0, note: "'Mannaggia!' es seguro en cualquier lugar." },
    { id: "par_06", level: "PAROLACCE", week: "S5", subLevel: "N1", topic: "parolacce", type: "mcq", skill: "produccion", modes: ["parolacce", "cancha"], isVulgar: false, prompt: "El árbitro marca una falta dudosa y protestas con un clásico seguro:", speak: "Ma dai! Non vale!", phonetic: "ma DAI! non VA-le", options: ["Ma dai! Non vale!", "Caspita, grazie!", "A domani!", "Meno male!"], optionNotes: ["¡Bien! 'Ma dai! Non vale!' = ¡no manches, no se vale!", "Eso da las gracias.", "Eso dice hasta mañana.", "Eso dice menos mal."], answer: 0, note: "'Non vale!' = ¡no se vale!" },
    { id: "par_07", level: "PAROLACCE", week: "S5", subLevel: "N1", topic: "parolacce", type: "mcq", skill: "comprension", modes: ["parolacce"], isVulgar: true, prompt: "Si en una pelea alguien dice 'Vaffanculo / Fanculo', ¿qué nivel de grosería es?", speak: "Ma dai, lascia stare!", phonetic: "LA-sha STA-re", options: ["Insulto directo ('vete a la mierda'); tú nunca lo uses con amigos", "Un saludo amable", "Una felicitación", "Pedir tiempo fuera"], optionNotes: ["¡Exacto! Comprenderlo evita líos; tú usa 'Lascia stare!' (déjalo así).", "Incorrecto: es insulto fuerte.", "Incorrecto: es ofensivo.", "Incorrecto: no pide tiempo fuera."], answer: 0, note: "Sustituto seguro: 'Lascia stare!'." },
    { id: "par_08", level: "PAROLACCE", week: "S5", subLevel: "N1", topic: "parolacce", type: "mcq", skill: "comprension", modes: ["parolacce"], isVulgar: true, prompt: "Oyes 'Che stronzo' o 'Che coglione' tras una entrada sucia. ¿Qué significa?", speak: "Che fallaccio, non si fa!", phonetic: "non si FA", options: ["'Qué cabrón / qué idiota' (insulto fuerte)", "'Qué buen árbitro'", "'Qué buen gol'", "'Qué buena jugada'"], optionNotes: ["¡Correcto! Ambos son insultos fuertes; en cancha basta decir 'Che fallaccio!'.", "Incorrecto: es un insulto.", "Incorrecto: no celebra gol.", "Incorrecto: critica la falta."], answer: 0, note: "En la cancha usa 'Che fallaccio!'." }
  ];

  return [...catalog, ...parolacceItems];
}

export const ITEMS_BANK = buildFull500Catalog();